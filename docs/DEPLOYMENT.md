# DEPLOYMENT.md — Production Infrastructure, Dockerization & DevOps
## EDU NEXUS ETHIOPIA: Secondary & Preparatory School Digital Management Platform

---

### 1. INFRASTRUCTURE & TOPOLOGY OVERVIEW

EduNexus Ethiopia is engineered for high reliability, cost efficiency, and horizontal scalability. The deployment topology accommodates both cloud-hosted setups (AWS, DigitalOcean, local Ethiopian cloud providers like Waryt/Ethio Telecom Cloud) and on-premises school district servers.

```mermaid
flowchart TD
    DNS[DNS / Cloudflare / ISP CDN] --> ReverseProxy[Nginx / Caddy Edge Gateway<br/>TLS 1.3 Termination & Rate Limiting]
    
    subgraph WebCluster["Web Frontend Tier"]
        Web1["Next.js Container 1"]
        Web2["Next.js Container 2"]
    end
    
    subgraph ApiCluster["Backend Application Tier"]
        Api1["NestJS Core API 1"]
        Api2["NestJS Core API 2"]
        Worker["BullMQ Background Worker"]
    end

    subgraph DataTier["Stateful Data Tier"]
        PgPrimary[(PostgreSQL 16 Primary)]
        PgReplica[(PostgreSQL Read Replica)]
        RedisCluster[(Redis 7 Caching & Queues)]
        ObjStore["Private Object Storage (S3 / MinIO)"]
    end

    ReverseProxy --> Web1
    ReverseProxy --> Web2
    ReverseProxy --> Api1
    ReverseProxy --> Api2
    Api1 --> RedisCluster
    Api2 --> RedisCluster
    Worker --> RedisCluster
    Api1 --> PgPrimary
    Api2 --> PgPrimary
    Worker --> PgPrimary
    PgPrimary -.->|Streaming Replication| PgReplica
    Api1 --> ObjStore
    Api2 --> ObjStore
```

---

### 2. DOCKER MULTI-STAGE BUILD SPECIFICATIONS

#### 2.1 Backend API (`apps/api/Dockerfile`)
```dockerfile
# Stage 1: Pruning & Dependencies
FROM node:20-alpine AS pruner
RUN apk add --no-cache libc6-compat
RUN npm install -g pnpm
WORKDIR /app
COPY . .
RUN pnpm --filter @edunexus/api --filter @edunexus/database --filter @edunexus/shared deploy pruned --prod

# Stage 2: Builder
FROM node:20-alpine AS builder
RUN npm install -g pnpm
WORKDIR /app
COPY --from=pruner /app .
RUN pnpm install --frozen-lockfile
RUN pnpm --filter @edunexus/database db:generate
RUN pnpm --filter @edunexus/api build

# Stage 3: Minimal Production Runner
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
RUN addgroup --system --gid 1001 nodejs && adduser --system --uid 1001 nestjs
COPY --from=builder --chown=nestjs:nodejs /app/apps/api/dist ./dist
COPY --from=builder --chown=nestjs:nodejs /app/node_modules ./node_modules
COPY --from=builder --chown=nestjs:nodejs /app/packages/database/prisma ./prisma
USER nestjs
EXPOSE 4000
CMD ["node", "dist/main.js"]
```

#### 2.2 Web Frontend (`apps/web/Dockerfile`)
```dockerfile
FROM node:20-alpine AS builder
RUN apk add --no-cache libc6-compat
RUN npm install -g pnpm
WORKDIR /app
COPY . .
RUN pnpm install --frozen-lockfile
RUN pnpm --filter @edunexus/web build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
RUN addgroup --system --gid 1001 nodejs && adduser --system --uid 1001 nextjs
COPY --from=builder /app/apps/web/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/apps/web/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/apps/web/.next/static ./.next/static
USER nextjs
EXPOSE 3000
CMD ["node", "server.js"]
```

---

### 3. ENVIRONMENT CONFIGURATION & SECRETS GOVERNANCE

Environment files must NEVER be committed to Git. An audited `.env.example` file defines all required keys:

```bash
# ==============================================================================
# EDU NEXUS ETHIOPIA - ENVIRONMENT CONFIGURATION TEMPLATE
# ==============================================================================

# System
NODE_ENV=production
PORT=4000
WEB_BASE_URL=https://portal.edunexus.et
API_BASE_URL=https://api.edunexus.et

# PostgreSQL & Prisma
DATABASE_URL=postgresql://edunexus_user:STRONG_SECURE_PASSWORD@postgres:5432/edunexus_db?schema=public&sslmode=prefer
DATABASE_DIRECT_URL=postgresql://edunexus_user:STRONG_SECURE_PASSWORD@postgres:5432/edunexus_db?schema=public

# Redis
REDIS_HOST=redis
REDIS_PORT=6379
REDIS_PASSWORD=STRONG_REDIS_PASSWORD

# JWT & Authentication
JWT_ACCESS_SECRET=GENERATE_64_BYTE_HEX_KEY
JWT_ACCESS_EXPIRATION=15m
JWT_REFRESH_SECRET=GENERATE_64_BYTE_HEX_KEY
JWT_REFRESH_EXPIRATION=7d

# File Storage (S3 / Local)
STORAGE_DRIVER=s3 # or 'local'
S3_ENDPOINT=https://s3.amazonaws.com
S3_REGION=eu-central-1
S3_BUCKET=edunexus-documents
S3_ACCESS_KEY_ID=AKIA...
S3_SECRET_ACCESS_KEY=...

# Payment Gateways (Ethiopian)
TELEBIRR_APP_ID=
TELEBIRR_APP_KEY=
TELEBIRR_SHORT_CODE=
TELEBIRR_PUBLIC_KEY=
CHAPA_SECRET_KEY=
CHAPA_WEBHOOK_SECRET=

# AI Provider Credentials
AI_DEFAULT_PROVIDER=google-gemini # or 'claude', 'openai', 'ollama'
GEMINI_API_KEY=
CLAUDE_API_KEY=
OPENAI_API_KEY=
OLLAMA_BASE_URL=http://localhost:11434

# Notification Providers
SMS_GATEWAY_URL=https://api.ethiotelecom.et/sms/v1/send
SMS_API_KEY=
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASS=
SMTP_FROM="EduNexus Ethiopia <noreply@edunexus.et>"
```

---

### 4. DATABASE MIGRATION STRATEGY

To preserve academic and financial data integrity during releases:

1. **Zero Destructive Migrations**: Columns are never dropped directly in production without a 2-phase release (Expand-and-Contract):
   - *Phase A*: Add new column as optional -> write application code writing to both -> migrate historical rows.
   - *Phase B*: Deprecate old column -> remove from application code -> drop column in subsequent migration.
2. **Automated Migration in CI/CD**:
   ```bash
   pnpm --filter @edunexus/database prisma migrate deploy
   ```
3. **Automated Disaster Recovery**:
   - Hourly WAL archiving for Point-In-Time Recovery (PITR).
   - Daily full database dump executed at 02:00 AM EAT (*Ethiopian Local Time*):
     ```bash
     pg_dump -Fc -Z 9 -U edunexus_user edunexus_db | openssl enc -aes-256-cbc -salt -out /backups/db-$(date +%Y%m%d).dump.enc
     ```

---

### 5. OBSERVABILITY, LOGGING & HEALTH ENDPOINTS

- **Liveness Probe**: `GET /health`
  - Returns `200 OK` if the process is responsive.
- **Readiness Probe**: `GET /ready`
  - Verifies live connectivity to PostgreSQL and Redis. Returns `503 Service Unavailable` if database queries fail.
- **Structured JSON Logging**: Every log entry uses **Pino** and includes:
  `{ "level": "info", "time": "2026-10-22T14:50:00.000Z", "reqId": "...", "tenantId": "...", "msg": "Student enrolled successfully" }`.
