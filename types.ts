
export type Language = 'ar' | 'fr';
export type EducationStage = string;
export type ExpenseCategory = 'salary_admin' | 'salary_teacher' | 'salary_support' | 'equipment' | 'maintenance' | 'utilities' | 'student_annual' | 'student_monthly' | 'school_services';
export type TransactionType = 'income' | 'expense';

export interface StageDefinition {
  id: string;
  labelAr: string;
  labelFr: string;
  icon: string;
  descAr: string;
  descFr: string;
}

export interface Subject {
  id: string;
  nameAr: string;
  nameFr: string;
  stage: EducationStage;
  defaultMax: number;
  coefficient: number;
  icon?: string;
  stream?: string;
}

export interface SchoolSettings {
  name: string;
  nameFr: string;
  logoUrl?: string;
  primaryColor: string;
  dren?: string;
  drenFr?: string;
  iden?: string;
  idenFr?: string;
}

export interface Student {
  id: string;
  name: string;
  stage: EducationStage;
  grade: string;
  parentContact: string;
  status: 'active' | 'suspended' | 'graduated';
  feesPaid: number;
  feesTotal: number;
  discount: number;
  rim: string;
  nationalId: string;
  absences?: number;
  monthlyPayments?: Record<string, number>;
  stream?: string;
  // New fields for fee separation
  registrationPaid?: number; // Annual registration fee paid
  registrationRequired?: number; // Annual registration fee required (e.g., 5000)
  monthlyFee?: number; // Monthly fee target (e.g., 1000)
  monthlyDiscounts?: Record<string, number>;
}

export interface Teacher {
  id: string;
  name: string;
  subject: string;
  email: string;
  hireDate: string;
  salary: number;
  role: 'admin' | 'teacher' | 'support' | 'professor';
  paymentMode: 'hourly' | 'daily' | 'monthly';
  rate: number;
  expectedUnits: number;
}

export interface AttendanceRecord {
  id: string;
  staffId: string;
  date: string;
  units: number;
  note?: string;
}

export interface AdvanceRecord {
  id: string;
  staffId: string;
  date: string;
  amount: number;
  note?: string;
}

export interface FinancialRecord {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: TransactionType;
  category: string;
  staffId?: string;
  meta?: {
    units: number;
    absences: number;
    unitPrice: number;
    advances?: number;
  };
}

export interface ExamRecord {
  id: string;
  studentId: string;
  subject: string;
  score: number;
  maxScore: number;
  absences?: number;
  date: string;
  stage: EducationStage;
  type: 'test' | 'exam';
  breakdown?: Record<string, number>;
  trimester?: number; // 1, 2, or 3 for tests
  testNumber?: number; // 1, 2, 3... for sequential tests within a trimester
}

export interface Resource {
  id: string;
  name: string;
  type: 'classroom' | 'equipment' | 'library';
  status: 'available' | 'occupied' | 'maintenance';
  location: string;
}

export interface DevNote {
  id: string;
  date: string;
  content: string;
  category: 'idea' | 'task' | 'suggestion';
}

export interface Translation {
  dashboard: string;
  academics: string;
  primary: string;
  middle: string;
  kindergarten: string;
  secondary: string;
  finance: string;
  income: string;
  expenses: string;
  salaries: string;
  exams: string;
  results: string;
  notes: string;
  settings: string;
  schoolName: string;
  search: string;
  add: string;
  edit: string;
  delete: string;
  save: string;
  cancel: string;
  name: string;
  grade: string;
  contact: string;
  status: string;
  subject: string;
  salary: string;
  amount: string;
  date: string;
  totalStudents: string;
  totalRevenue: string;
  totalExpenses: string;
  transcripts: string;
  fees: string;
  resources: string;
  students: string;
  teachers: string;
  rim: string;
  nationalId: string;
  parentContact: string;
  exportExcel: string;
  discount: string;
  studentIncome: string;
  annualFees: string;
  monthlyFees: string;
  servicesIncome: string;
  curriculum: string;
  tests: string;
  test: string;
  exam: string;
  contribution: string;
  bankily: string;
  masrvi: string;
  sedad: string;
  accountNumber: string;
  supportDev: string;
  selectSubCategory: string;
  addLevel: string;
  saveLevel: string;
  addStage: string;
  stageDesc: string;
  classTranscript: string;
  importList: string;
  student: string;
  collect: string;
  year: string;
  monthlySmall: string;
  annualSmall: string;
  totalPaid: string;
  currency: string;
  registration: string;
  monthlyFeeAmount: string;
  paid: string;
  inProgress: string;
  history: string;
  financialHistory: string;
  instantUpdate: string;
  totalAbsenceHours: string;
  annualFeesSummary: string;
  paidOutOf: string;
  complete: string;
  incomplete: string;
  registeredMonthlyPayments: string;
  received: string;
  noMonthlyPayments: string;
  fullName: string;
  parentPhone: string;
  generalSettings: string;
  monthPaymentFor: string;
  fixedMonthlyFee: string;
  monthDiscount: string;
  netAmountDue: string;
  paidAmount: string;
  requiredRegistrationFee: string;
  paidRegistrationFee: string;
  noRecordsFound: string;
  recordOperation: string;
  currentRecordsTotal: string;
  searchOperations: string;
  previousOperations: string;
  selectedOperation: string;
  similarPreviousOperations: string;
  noRelatedHistory: string;
  editTransaction: string;
  recordTransaction: string;
  confirmDelete: string;
  deleteWarning: string;
  yesDelete: string;
  addStudent: string;
  updateData: string;
  saveStudent: string;
}
