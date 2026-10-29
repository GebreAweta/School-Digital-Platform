import { PrismaClient, SchoolType, RoleType, AcademicStream } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding initial EduNexus platform data...');

  // Create flagship demo school (Menelik II Secondary School)
  const school = await prisma.school.upsert({
    where: { code: 'ENS-AA-001' },
    update: {},
    create: {
      code: 'ENS-AA-001',
      name: 'Menelik II Secondary School',
      nameAmharic: 'ዳግማዊ ምኒልክ 2ኛ ደረጃ ትምህርት ቤት',
      type: SchoolType.GOVERNMENT,
      email: 'info@menelikschool.edu.et',
      phoneNumber: '+251111223344',
      region: 'Addis Ababa',
      subCityOrZone: 'Arada Sub-City',
      woreda: 'Woreda 01',
      kebele: 'Kebele 05',
      establishedYear: 1908,
      isActive: true,
      settings: {
        gradingScale: 'PERCENTAGE',
        passingScore: 50.0,
        periodsPerDay: 7,
      },
    },
  });

  // Create main campus
  const mainCampus = await prisma.campus.upsert({
    where: { id: 'campus-menelik-main' },
    update: {},
    create: {
      id: 'campus-menelik-main',
      schoolId: school.id,
      name: 'Main Preparatory Campus',
      address: 'Arada, King George VI St, Addis Ababa',
      isMain: true,
    },
  });

  // Create current academic year (2017 E.C. / 2024-2025 G.C.)
  const academicYear = await prisma.academicYear.upsert({
    where: {
      schoolId_ethiopianYear: {
        schoolId: school.id,
        ethiopianYear: 2017,
      },
    },
    update: {},
    create: {
      schoolId: school.id,
      name: '2017 E.C. (2024-2025 G.C.)',
      ethiopianYear: 2017,
      gregorianStart: new Date('2024-09-11T00:00:00Z'),
      gregorianEnd: new Date('2025-07-07T23:59:59Z'),
      isCurrent: true,
    },
  });

  // Create terms (Semester 1 & 2)
  await prisma.term.upsert({
    where: {
      academicYearId_termNumber: {
        academicYearId: academicYear.id,
        termNumber: 1,
      },
    },
    update: {},
    create: {
      academicYearId: academicYear.id,
      name: 'Semester 1',
      termNumber: 1,
      startDate: new Date('2024-09-16T00:00:00Z'),
      endDate: new Date('2025-01-30T23:59:59Z'),
    },
  });

  await prisma.term.upsert({
    where: {
      academicYearId_termNumber: {
        academicYearId: academicYear.id,
        termNumber: 2,
      },
    },
    update: {},
    create: {
      academicYearId: academicYear.id,
      name: 'Semester 2',
      termNumber: 2,
      startDate: new Date('2025-02-10T00:00:00Z'),
      endDate: new Date('2025-06-30T23:59:59Z'),
    },
  });

  // Create grade levels (Grades 9 - 12)
  const gradeLevelsConfig = [
    { levelNumber: 9, name: 'Grade 9', stream: AcademicStream.GENERAL },
    { levelNumber: 10, name: 'Grade 10', stream: AcademicStream.GENERAL },
    { levelNumber: 11, name: 'Grade 11 - Natural Science', stream: AcademicStream.NATURAL_SCIENCE },
    { levelNumber: 11, name: 'Grade 11 - Social Science', stream: AcademicStream.SOCIAL_SCIENCE },
    { levelNumber: 12, name: 'Grade 12 - Natural Science', stream: AcademicStream.NATURAL_SCIENCE },
    { levelNumber: 12, name: 'Grade 12 - Social Science', stream: AcademicStream.SOCIAL_SCIENCE },
  ];

  for (const gl of gradeLevelsConfig) {
    await prisma.gradeLevel.upsert({
      where: {
        schoolId_levelNumber_stream: {
          schoolId: school.id,
          levelNumber: gl.levelNumber,
          stream: gl.stream,
        },
      },
      update: {},
      create: {
        schoolId: school.id,
        levelNumber: gl.levelNumber,
        name: gl.name,
        stream: gl.stream,
      },
    });
  }

  // Pre-hashed Argon2id for 'Password@123'
  const defaultPasswordHash = '$argon2id$v=19$m=65536,t=3,p=1$wYn2Xz+3KXv2gNIkz5hRHA$Bzk6rFVQXJg0TgEzobl930UPIbTz4ZVhe9XAIJrYLBM';

  const usersToSeed = [
    { username: 'superadmin', email: 'superadmin@edunexus.et', phone: '+251911000001', role: RoleType.SUPER_ADMIN, schoolId: null },
    { username: 'principal', email: 'principal@menelikschool.edu.et', phone: '+251911000002', role: RoleType.PRINCIPAL, schoolId: school.id },
    { username: 'viceprincipal', email: 'vice.principal@menelikschool.edu.et', phone: '+251911000003', role: RoleType.VICE_PRINCIPAL, schoolId: school.id },
    { username: 'coordinator', email: 'academic.coord@menelikschool.edu.et', phone: '+251911000004', role: RoleType.ACADEMIC_COORDINATOR, schoolId: school.id },
    { username: 'teacher', email: 'birhanu.k@menelikschool.edu.et', phone: '+251911000005', role: RoleType.TEACHER, schoolId: school.id },
    { username: 'classteacher', email: 'tigist.a@menelikschool.edu.et', phone: '+251911000006', role: RoleType.CLASS_TEACHER, schoolId: school.id },
    { username: 'accountant', email: 'finance@menelikschool.edu.et', phone: '+251911000007', role: RoleType.ACCOUNTANT, schoolId: school.id },
    { username: 'admin', email: 'admin@menelikschool.edu.et', phone: '+251911000008', role: RoleType.SCHOOL_ADMIN, schoolId: school.id },
    { username: 'student', email: 'abebe.b@student.menelikschool.edu.et', phone: '+251911000009', role: RoleType.STUDENT, schoolId: school.id },
    { username: 'parent', email: 'almaz.tefera@gmail.com', phone: '+251911000010', role: RoleType.PARENT, schoolId: school.id },
  ];

  console.log('Seeding initial platform users & roles (Password@123)...');
  for (const u of usersToSeed) {
    const user = await prisma.user.upsert({
      where: { username: u.username },
      update: {
        passwordHash: defaultPasswordHash,
        email: u.email,
        phoneNumber: u.phone,
        schoolId: u.schoolId,
        isActive: true,
      },
      create: {
        username: u.username,
        email: u.email,
        phoneNumber: u.phone,
        passwordHash: defaultPasswordHash,
        schoolId: u.schoolId,
        isActive: true,
      },
    });

    await prisma.userRole.upsert({
      where: {
        userId_role: {
          userId: user.id,
          role: u.role,
        },
      },
      update: {},
      create: {
        userId: user.id,
        role: u.role,
      },
    });
  }

  console.log('Seeding completed successfully.');
}

main()
  .catch((e) => {
    console.error('Seeding error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
