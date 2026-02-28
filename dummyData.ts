import { Student, Teacher, FinancialRecord, ExamRecord, TransactionType } from './types';

export const dummyStudents: Student[] = [
    // Kindergarten
    {
        id: 's_kg_1', name: 'أحمد ولد محمد', stage: 'kindergarten', grade: 'GS', parentContact: '22334455', status: 'active',
        feesPaid: 5000, feesTotal: 15000, discount: 0, rim: 'R24-KG-01', nationalId: '1000223344', monthlyPayments: { 'Oct': 1000, 'Nov': 1000 },
        registrationPaid: 5000, registrationRequired: 5000, monthlyFee: 1000, absences: 2
    },
    {
        id: 's_kg_2', name: 'فاطمة بنت علي', stage: 'kindergarten', grade: 'MS', parentContact: '22334456', status: 'active',
        feesPaid: 0, feesTotal: 15000, discount: 1000, rim: 'R24-KG-02', nationalId: '1000223345', monthlyPayments: {},
        registrationPaid: 0, registrationRequired: 5000, monthlyFee: 1000, absences: 0
    },

    // Primary
    {
        id: 's_pr_1', name: 'سيدي محمد ولد الشيخ', stage: 'primary', grade: '1AF', parentContact: '33445566', status: 'active',
        feesPaid: 7000, feesTotal: 25000, discount: 0, rim: 'R24-PR-01', nationalId: '2000334455', monthlyPayments: { 'Oct': 2000 },
        registrationPaid: 5000, registrationRequired: 5000, monthlyFee: 2000, absences: 1
    },
    {
        id: 's_pr_2', name: 'عائشة بنت أحمد', stage: 'primary', grade: '6AP', parentContact: '33445567', status: 'active',
        feesPaid: 25000, feesTotal: 25000, discount: 0, rim: 'R24-PR-02', nationalId: '2000334456', monthlyPayments: { 'Oct': 2000, 'Nov': 2000, 'Dec': 2000, 'Jan': 2000, 'Feb': 2000, 'Mar': 2000, 'Apr': 2000, 'May': 2000, 'Jun': 2000 },
        registrationPaid: 5000, registrationRequired: 5000, monthlyFee: 2000, absences: 5
    },
    {
        id: 's_pr_3', name: 'عمر ولد إبراهيم', stage: 'primary', grade: '3AP', parentContact: '33445568', status: 'suspended',
        feesPaid: 0, feesTotal: 25000, discount: 0, rim: 'R24-PR-03', nationalId: '2000334457', monthlyPayments: {},
        registrationPaid: 0, registrationRequired: 5000, monthlyFee: 2000, absences: 10
    },

    // Middle
    {
        id: 's_md_1', name: 'خديجة بنت محمود', stage: 'middle', grade: '1AM', parentContact: '44556677', status: 'active',
        feesPaid: 11000, feesTotal: 35000, discount: 0, rim: 'R24-MD-01', nationalId: '3000445566', monthlyPayments: { 'Oct': 3000, 'Nov': 3000 },
        registrationPaid: 5000, registrationRequired: 5000, monthlyFee: 3000, absences: 0
    },
    {
        id: 's_md_2', name: 'عبد الله ولد سالم', stage: 'middle', grade: '4AM', parentContact: '44556678', status: 'active',
        feesPaid: 5000, feesTotal: 35000, discount: 5000, rim: 'R24-MD-02', nationalId: '3000445567', monthlyPayments: {},
        registrationPaid: 5000, registrationRequired: 5000, monthlyFee: 3000, absences: 3
    },

    // Secondary
    {
        id: 's_sc_1', name: 'مريم بنت المصطفى', stage: 'secondary', grade: '7C', stream: 'علوم طبيعية', parentContact: '55667788', status: 'active',
        feesPaid: 45000, feesTotal: 45000, discount: 0, rim: 'R24-SC-01', nationalId: '4000556677', monthlyPayments: { 'Oct': 4000, 'Nov': 4000, 'Dec': 4000, 'Jan': 4000, 'Feb': 4000, 'Mar': 4000, 'Apr': 4000, 'May': 4000, 'Jun': 4000 },
        registrationPaid: 5000, registrationRequired: 5000, monthlyFee: 4000, absences: 1
    },
    {
        id: 's_sc_2', name: 'محمد ولد الحسن', stage: 'secondary', grade: '5A', stream: 'آداب عصرية', parentContact: '55667789', status: 'active',
        feesPaid: 13000, feesTotal: 45000, discount: 0, rim: 'R24-SC-02', nationalId: '4000556678', monthlyPayments: { 'Oct': 4000, 'Nov': 4000 },
        registrationPaid: 5000, registrationRequired: 5000, monthlyFee: 4000, absences: 4
    },
];

export const dummyTeachers: Teacher[] = [
    { id: 't1', name: 'الأستاذ أحمد (رياضيات)', subject: 'الرياضيات', email: 'ahmed@school.com', hireDate: '2023-09-01', salary: 15000, role: 'teacher', paymentMode: 'monthly', rate: 0, expectedUnits: 20 },
    { id: 't2', name: 'الأستاذة مريم (فرنسية)', subject: 'اللغة الفرنسية', email: 'mariem@school.com', hireDate: '2023-09-01', salary: 12000, role: 'teacher', paymentMode: 'hourly', rate: 500, expectedUnits: 40 },
    { id: 't3', name: 'المدير العام', subject: 'إدارة', email: 'admin@school.com', hireDate: '2022-01-01', salary: 30000, role: 'admin', paymentMode: 'monthly', rate: 0, expectedUnits: 0 },
    { id: 't4', name: 'الحارس بوبكر', subject: 'أمن', email: 'security@school.com', hireDate: '2022-05-01', salary: 8000, role: 'support', paymentMode: 'monthly', rate: 0, expectedUnits: 0 },
    { id: 't5', name: 'الأستاذ الشيخ (إسلامية)', subject: 'التربية الإسلامية', email: 'cheikh@school.com', hireDate: '2020-09-01', salary: 14000, role: 'teacher', paymentMode: 'monthly', rate: 0, expectedUnits: 18 },
];

export const dummyFinances: FinancialRecord[] = [
    // Income
    { id: 'inc_1', date: '2023-10-01', description: 'رسوم تسجيل - أحمد ولد محمد', amount: 5000, type: 'income', category: 'student_annual', staffId: undefined },
    { id: 'inc_2', date: '2023-10-01', description: 'شهر أكتوبر - أحمد ولد محمد', amount: 1000, type: 'income', category: 'student_monthly', staffId: undefined },
    { id: 'inc_3', date: '2023-10-02', description: 'رسوم تسجيل - سيدي محمد', amount: 5000, type: 'income', category: 'student_annual', staffId: undefined },
    { id: 'inc_4', date: '2023-10-05', description: 'بيع زي مدرسي', amount: 2500, type: 'income', category: 'school_services', staffId: undefined },

    // Expenses
    { id: 'exp_1', date: '2023-10-30', description: 'راتب أكتوبر - المدير العام', amount: 30000, type: 'expense', category: 'salary_admin', staffId: 't3' },
    { id: 'exp_2', date: '2023-10-30', description: 'راتب أكتوبر - الأستاذ أحمد', amount: 15000, type: 'expense', category: 'salary_teacher', staffId: 't1' },
    { id: 'exp_3', date: '2023-10-15', description: 'صيانة مكيفات', amount: 4500, type: 'expense', category: 'maintenance', staffId: undefined },
    { id: 'exp_4', date: '2023-10-20', description: 'فاتورة كهرباء', amount: 12000, type: 'expense', category: 'utilities', staffId: undefined },
    { id: 'exp_5', date: '2023-10-01', description: 'شراء طباشير وأقلام', amount: 1500, type: 'expense', category: 'equipment', staffId: undefined },
];

export const dummyExams: ExamRecord[] = [
    // Primary Exams
    { id: 'ex_1', studentId: 's_pr_1', subject: 's3', score: 35, maxScore: 40, date: '2023-11-15', stage: 'primary', type: 'test', trimester: 1, testNumber: 1, absences: 0 },
    { id: 'ex_2', studentId: 's_pr_1', subject: 's2', score: 70, maxScore: 80, date: '2023-11-16', stage: 'primary', type: 'test', trimester: 1, testNumber: 1, absences: 0 },

    // Secondary Exams
    { id: 'ex_3', studentId: 's_sc_1', subject: 'sec7', score: 18, maxScore: 20, date: '2023-12-20', stage: 'secondary', type: 'exam', trimester: 1, absences: 0 },
    { id: 'ex_4', studentId: 's_sc_1', subject: 'sec8', score: 16.5, maxScore: 20, date: '2023-12-21', stage: 'secondary', type: 'exam', trimester: 1, absences: 0 },

    // Middle Exams
    { id: 'ex_5', studentId: 's_md_1', subject: 'm3', score: 19, maxScore: 20, date: '2023-11-10', stage: 'middle', type: 'test', trimester: 1, testNumber: 1, absences: 0 },
    { id: 'ex_6', studentId: 's_md_2', subject: 'm3', score: 12, maxScore: 20, date: '2023-11-10', stage: 'middle', type: 'test', trimester: 1, testNumber: 1, absences: 0 },
];
