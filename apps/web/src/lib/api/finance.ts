import { apiClient, ApiEnvelope } from './client';

export interface FeeSchedule {
  id: string;
  schoolId: string;
  academicYearId: string;
  name: string;
  amount: number;
  frequency: string;
  createdAt: string;
  updatedAt: string;
}

export interface StudentInvoice {
  id: string;
  schoolId: string;
  studentId: string;
  feeScheduleId: string;
  invoiceNumber: string;
  ethiopianMonth: number;
  amount: number;
  amountPaid: number;
  status: 'PENDING' | 'PARTIALLY_PAID' | 'PAID' | 'OVERDUE' | 'CANCELLED';
  dueDate: string;
  feeSchedule?: FeeSchedule;
  payments?: PaymentRecord[];
}

export interface PaymentRecord {
  id: string;
  invoiceId: string;
  receiptNumber: string;
  amount: number;
  paymentMethod: 'CASH' | 'TELEBIRR' | 'CBE_BIRR' | 'BANK_TRANSFER';
  transactionReference?: string;
  recordedByUserId: string;
  paidAt: string;
}

export interface CreateFeeSchedulePayload {
  academicYearId: string;
  name: string;
  amount: number;
  frequency?: string;
}

export interface GenerateInvoicesPayload {
  academicYearId: string;
  ethiopianMonth: number;
  feeScheduleId: string;
  dueDate: string;
}

export interface RecordCashPaymentPayload {
  invoiceId: string;
  amount: number;
  notes?: string;
}

export interface InitiateTelebirrPayload {
  invoiceId: string;
  returnUrl?: string;
}

export interface TelebirrCheckoutResult {
  paymentUrl: string;
  transactionRef: string;
  orderId: string;
}

export async function createFeeSchedule(
  payload: CreateFeeSchedulePayload
): Promise<ApiEnvelope<FeeSchedule>> {
  return apiClient.post<FeeSchedule>('/finance/fee-schedules', payload);
}

export async function getFeeSchedules(
  academicYearId?: string
): Promise<ApiEnvelope<FeeSchedule[]>> {
  return apiClient.get<FeeSchedule[]>('/finance/fee-schedules', {
    params: academicYearId ? { academicYearId } : {},
  });
}

export async function generateMonthlyInvoices(
  payload: GenerateInvoicesPayload
): Promise<ApiEnvelope<{ generatedCount: number }>> {
  return apiClient.post<{ generatedCount: number }>('/finance/invoices/generate-monthly', payload);
}

export async function recordCashPayment(
  payload: RecordCashPaymentPayload
): Promise<ApiEnvelope<PaymentRecord>> {
  return apiClient.post<PaymentRecord>('/finance/payments/cash', payload);
}

export async function initiateTelebirrPayment(
  payload: InitiateTelebirrPayload
): Promise<ApiEnvelope<TelebirrCheckoutResult>> {
  return apiClient.post<TelebirrCheckoutResult>('/finance/payments/telebirr/initiate', payload);
}

export async function getStudentInvoices(
  studentId: string
): Promise<ApiEnvelope<StudentInvoice[]>> {
  return apiClient.get<StudentInvoice[]>(`/finance/invoices/students/${studentId}`);
}
