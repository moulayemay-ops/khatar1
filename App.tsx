
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useParams } from 'react-router-dom';
import { translations } from './constants';
import {
  Language, Student, Teacher, FinancialRecord,
  ExamRecord, DevNote, SchoolSettings, EducationStage, Subject, StageDefinition
} from './types';
import { dummyStudents, dummyTeachers, dummyFinances, dummyExams } from './dummyData';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import StageModule from './components/StageModule';
import FinanceModule from './components/FinanceModule';
import ExamModule from './components/ExamModule';
import ExamClassesModule from './components/ExamClassesModule';
import ExamStudentModule from './components/ExamStudentModule';
import NotesModule from './components/NotesModule';
import SettingsModule from './components/SettingsModule';
import CategoryLanding from './components/CategoryLanding';
import StageClassesModule from './components/StageClassesModule';
import IncomeLanding from './components/IncomeLanding';
import MonthSelectionModule from './components/MonthSelectionModule';
import TeacherModule from './components/TeacherModule';
import CurriculumModule from './components/CurriculumModule';
import TranscriptView from './components/TranscriptView';
import SecondaryStreamsModule from './components/SecondaryStreamsModule';
import ExamStreamsModule from './components/ExamStreamsModule';
import MasterSheet from './components/MasterSheet';
import BatchTranscripts from './components/BatchTranscripts';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('ar');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('darkMode') === 'true';
  });
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);

  const [settings, setSettings] = useState<SchoolSettings>({
    name: 'مدرسة التميز الخاصة',
    nameFr: 'Ecole Excellence Privée',
    primaryColor: '#2563eb',
    dren: 'اترارزة',
    drenFr: 'Trarza',
    iden: 'روصو',
    idenFr: 'Rosso',
    logoUrl: ''
  });

  const [stages, setStages] = useState<StageDefinition[]>([
    { id: 'kindergarten', labelAr: 'الروضة', labelFr: 'Maternelle', icon: 'Baby', descAr: 'إدارة أطفال الروضة والمستويات الصغرى', descFr: 'Gestion de la maternelle' },
    { id: 'primary', labelAr: 'الابتدائي', labelFr: 'Primaire', icon: 'School', descAr: 'إدارة تلاميذ الابتدائي وتوزيع الأقسام', descFr: 'Gestion des élèves du primaire' },
    { id: 'middle', labelAr: 'المتوسط', labelFr: 'Moyen', icon: 'Users', descAr: 'متابعة تلاميذ المتوسط والنتائج', descFr: 'Suivi des élèves du moyen' },
    { id: 'secondary', labelAr: 'الثانوي', labelFr: 'Secondaire', icon: 'GraduationCap', descAr: 'تنظيم الشعب والتحضير للبكالوريا', descFr: 'Organisation et baccalauréat' },
  ]);

  const [subjects, setSubjects] = useState<Subject[]>([
    // Primary Subjects (Based on 4 AF model)
    { id: 's1', nameAr: 'التربية الإسلامية', nameFr: 'Éducation Islamique', stage: 'primary', defaultMax: 30, coefficient: 1 },
    { id: 's2', nameAr: 'اللغة العربية', nameFr: 'Langue Arabe', stage: 'primary', defaultMax: 50, coefficient: 1 },
    { id: 's3', nameAr: 'الرياضيات', nameFr: 'Mathématiques', stage: 'primary', defaultMax: 40, coefficient: 1 },
    { id: 's4', nameAr: 'التربية المدنية', nameFr: 'Instruction Civique', stage: 'primary', defaultMax: 10, coefficient: 1 },
    { id: 's5', nameAr: 'التربية الفنية', nameFr: 'Éducation Artistique', stage: 'primary', defaultMax: 10, coefficient: 1 },
    { id: 's6', nameAr: 'العلوم الطبيعية', nameFr: 'Sciences Naturelles', stage: 'primary', defaultMax: 10, coefficient: 1 },
    { id: 's7', nameAr: 'الرياضة البدنية', nameFr: 'Éducation Physique', stage: 'primary', defaultMax: 10, coefficient: 1 },
    { id: 's8', nameAr: 'اللغة الفرنسية', nameFr: 'Langue Française', stage: 'primary', defaultMax: 30, coefficient: 1 },
    { id: 's9', nameAr: 'التاريخ والجغرافيا', nameFr: 'Histoire-Géo', stage: 'primary', defaultMax: 10, coefficient: 1 },

    // Middle Subjects
    { id: 'm1', nameAr: 'التربية الإسلامية', nameFr: 'Éducation Islamique', stage: 'middle', defaultMax: 20, coefficient: 2 },
    { id: 'm2', nameAr: 'اللغة العربية', nameFr: 'Langue Arabe', stage: 'middle', defaultMax: 20, coefficient: 4 },
    { id: 'm3', nameAr: 'الرياضيات', nameFr: 'Mathématiques', stage: 'middle', defaultMax: 20, coefficient: 4 },
    { id: 'm4', nameAr: 'الفيزياء والكيمياء', nameFr: 'Physique-Chimie', stage: 'middle', defaultMax: 20, coefficient: 3 },
    { id: 'm5', nameAr: 'العلوم الطبيعية', nameFr: 'Sciences Naturelles', stage: 'middle', defaultMax: 20, coefficient: 3 },
    { id: 'm6', nameAr: 'اللغة الفرنسية', nameFr: 'Langue Française', stage: 'middle', defaultMax: 20, coefficient: 4 },
    { id: 'm7', nameAr: 'اللغة الإنجليزية', nameFr: 'Anglais', stage: 'middle', defaultMax: 20, coefficient: 2 },
    { id: 'm8', nameAr: 'التاريخ والجغرافيا', nameFr: 'Histoire-Géo', stage: 'middle', defaultMax: 20, coefficient: 2 },
    { id: 'm9', nameAr: 'التربية المدنية', nameFr: 'Instruction Civique', stage: 'middle', defaultMax: 20, coefficient: 1 },

    // Secondary Subjects (Based on 2AS model)
    { id: 'sec1', nameAr: 'التربية الإسلامية', nameFr: 'Éducation Islamique', stage: 'secondary', defaultMax: 20, coefficient: 3 },
    { id: 'sec2', nameAr: 'اللغة العربية', nameFr: 'Langue Arabe', stage: 'secondary', defaultMax: 20, coefficient: 5 },
    { id: 'sec3', nameAr: 'اللغة الفرنسية', nameFr: 'Langue Française', stage: 'secondary', defaultMax: 20, coefficient: 4 },
    { id: 'sec4', nameAr: 'اللغة الإنجليزية', nameFr: 'Anglais', stage: 'secondary', defaultMax: 20, coefficient: 1 },
    { id: 'sec5', nameAr: 'التاريخ والجغرافيا', nameFr: 'Histoire-Géo', stage: 'secondary', defaultMax: 20, coefficient: 2 },
    { id: 'sec6', nameAr: 'الفلسفة', nameFr: 'Philosophie', stage: 'secondary', defaultMax: 20, coefficient: 2 },
    { id: 'sec7', nameAr: 'الرياضيات', nameFr: 'Mathématiques', stage: 'secondary', stream: 'علوم طبيعية', defaultMax: 20, coefficient: 5 },
    { id: 'sec8', nameAr: 'الفيزياء والكيمياء', nameFr: 'Physique-Chimie', stage: 'secondary', stream: 'علوم طبيعية', defaultMax: 20, coefficient: 2 },
    { id: 'sec9', nameAr: 'العلوم الطبيعية', nameFr: 'Sciences de la Vie', stage: 'secondary', stream: 'علوم طبيعية', defaultMax: 20, coefficient: 2 },
    { id: 'sec10', nameAr: 'المعلوماتية', nameFr: 'Informatique', stage: 'secondary', defaultMax: 20, coefficient: 1 },
    { id: 'sec11', nameAr: 'التربية المدنية', nameFr: 'Instruction Civique', stage: 'secondary', defaultMax: 20, coefficient: 1 },

    // Secondary Letters (L/A)
    { id: 'secL1', nameAr: 'الأدب العربي', nameFr: 'Littérature Arabe', stage: 'secondary', stream: 'آداب عصرية', defaultMax: 20, coefficient: 5 },
    { id: 'secL2', nameAr: 'الفكر الإسلامي', nameFr: 'Pensée Islamique', stage: 'secondary', stream: 'آداب عصرية', defaultMax: 20, coefficient: 3 },

    // Global "Repeated" Subject
    { id: 'glob0', nameAr: 'السلوك والمواظبة', nameFr: 'Conduite & Assiduité', stage: 'kindergarten', defaultMax: 20, coefficient: 1 },
    { id: 'glob1', nameAr: 'السلوك والمواظبة', nameFr: 'Conduite & Assiduité', stage: 'primary', defaultMax: 20, coefficient: 1 },
    { id: 'glob2', nameAr: 'السلوك والمواظبة', nameFr: 'Conduite & Assiduité', stage: 'middle', defaultMax: 20, coefficient: 1 },
    { id: 'glob3', nameAr: 'السلوك والمواظبة', nameFr: 'Conduite & Assiduité', stage: 'secondary', defaultMax: 20, coefficient: 1 },
  ]);



  // ... (inside component)

  const [students, setStudents] = useState<Student[]>(dummyStudents);

  const [allGrades, setAllGrades] = useState<Record<string, string[]>>({
    kindergarten: ['PS', 'MS', 'GS'],
    primary: ['1AF', '2AP', '3AP', '4AP', '5AP', '6AP'],
    middle: ['1AM', '2AM', '3AM', '4AM'],
    secondary: ['1AS', '2AS', '3AS']
  });

  const [secondaryStreams, setSecondaryStreams] = useState<string[]>(['علوم طبيعية', 'آداب عصرية']);
  const [secondaryClasses, setSecondaryClasses] = useState<Record<string, string[]>>({
    'علوم طبيعية': ['1AS-SN', '2AS-SN', '3AS-SN', '7C'],
    'آداب عصرية': ['1AS-L', '2AS-L', '3AS-L', '7A']
  });

  const [teachers, setTeachers] = useState<Teacher[]>(dummyTeachers);

  const [finances, setFinances] = useState<FinancialRecord[]>(dummyFinances);
  const [exams, setExams] = useState<ExamRecord[]>(dummyExams);
  const [notes, setNotes] = useState<DevNote[]>([]);

  const t = translations[lang];

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('darkMode', isDarkMode.toString());
  }, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);
  const toggleSidebar = () => setIsSidebarCollapsed(!isSidebarCollapsed);

  return (
    <Router>
      <style>
        {`
          :root {
            --primary-color: ${settings.primaryColor};
            --primary-color-rgb: ${hexToRgb(settings.primaryColor)};
          }
          .text-primary { color: var(--primary-color) !important; }
          .bg-primary { background-color: var(--primary-color) !important; }
          .border-primary { border-color: var(--primary-color) !important; }
          .ring-primary { --tw-ring-color: var(--primary-color) !important; }
        `}
      </style>
      <div className={`flex h-screen overflow-hidden ${isDarkMode ? 'bg-slate-950 text-white' : 'bg-slate-50 text-slate-900'}`}>
        <Sidebar
          lang={lang}
          t={t}
          settings={settings}
          isCollapsed={isSidebarCollapsed}
          onToggle={toggleSidebar}
        />
        <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
          <Header
            lang={lang}
            setLang={setLang}
            t={t}
            settings={settings}
            isDarkMode={isDarkMode}
            toggleDarkMode={toggleDarkMode}
          />
          <main className="flex-1 overflow-y-auto p-4 md:p-8 dark:bg-slate-950 transition-colors duration-300">
            <Routes>
              <Route path="/" element={<Dashboard t={t} students={students} teachers={teachers} finances={finances} lang={lang} isDarkMode={isDarkMode} />} />

              {/* Academics Section */}
              <Route path="/academics" element={<CategoryLanding category="academics" t={t} lang={lang} stages={stages} setStages={setStages} setAllGrades={setAllGrades} />} />
              <Route path="/academics/curriculum" element={<CurriculumModule t={t} subjects={subjects} setSubjects={setSubjects} lang={lang} />} />
              <Route path="/academics/:stage" element={
                <StageClassesWrapper
                  t={t} students={students} setStudents={setStudents} lang={lang}
                  allGrades={allGrades} setAllGrades={setAllGrades} stages={stages}
                  secondaryStreams={secondaryStreams} setSecondaryStreams={setSecondaryStreams}
                  secondaryClasses={secondaryClasses} setSecondaryClasses={setSecondaryClasses}
                />
              } />
              <Route path="/academics/secondary/:stream" element={<StageClassesModule t={t} students={students} setStudents={setStudents} lang={lang} allGrades={secondaryClasses} setAllGrades={setSecondaryClasses} stages={stages} />} />
              <Route path="/academics/:stage/:grade" element={<StageModule t={t} students={students} setStudents={setStudents} />} />
              <Route path="/academics/secondary/:stream/:grade" element={<StageModule t={t} students={students} setStudents={setStudents} />} />

              {/* Finance Section */}
              <Route path="/finance" element={<CategoryLanding category="finance" t={t} lang={lang} stages={stages} />} />

              {/* Income Routes */}
              <Route path="/finance/income" element={<IncomeLanding t={t} lang={lang} />} />

              <Route path="/finance/income/annual" element={<CategoryLanding category="financeAnnual" t={t} lang={lang} stages={stages} />} />
              <Route path="/finance/income/annual/:stage" element={<StageClassesModule t={t} students={students} setStudents={setStudents} lang={lang} basePath="/finance/income/annual" allGrades={allGrades} setAllGrades={setAllGrades} stages={stages} />} />
              <Route path="/finance/income/annual/:stage/:grade" element={<StageModule t={t} students={students} setStudents={setStudents} basePath="/finance/income/annual" />} />

              <Route path="/finance/income/monthly" element={<CategoryLanding category="financeMonthly" t={t} lang={lang} stages={stages} />} />
              <Route path="/finance/income/monthly/:stage" element={<StageClassesModule t={t} students={students} setStudents={setStudents} lang={lang} basePath="/finance/income/monthly" allGrades={allGrades} setAllGrades={setAllGrades} stages={stages} />} />
              <Route path="/finance/income/monthly/:stage/:grade" element={<MonthSelectionModule t={t} lang={lang} basePath="/finance/income/monthly" students={students} />} />
              <Route path="/finance/income/monthly/:stage/:grade/:month" element={<StageModule t={t} students={students} setStudents={setStudents} basePath="/finance/income/monthly" />} />

              {/* View Expenses & Salaries */}
              <Route path="/finance-view/expenses" element={<FinanceModule t={t} finances={finances} setFinances={setFinances} teachers={teachers} />} />
              <Route path="/finance-view/salaries" element={<TeacherModule t={t} teachers={teachers} setTeachers={setTeachers} finances={finances} setFinances={setFinances} />} />
              <Route path="/finance-view/school_services" element={<FinanceModule t={t} finances={finances} setFinances={setFinances} teachers={teachers} />} />

              {/* Exams Section */}
              <Route path="/exams" element={<CategoryLanding category="exams" t={t} lang={lang} stages={stages} />} />
              <Route path="/exams/:stage" element={<ExamModule t={t} exams={exams} students={students} setExams={setExams} allGrades={allGrades} stages={stages} />} />
              <Route path="/exams/:stage/:examId/:type" element={
                <ExamClassesWrapper
                  t={t} students={students} setStudents={setStudents}
                  lang={lang}
                  allGrades={allGrades} setAllGrades={setAllGrades}
                  exams={exams} setExams={setExams}
                  secondaryStreams={secondaryStreams} setSecondaryStreams={setSecondaryStreams}
                  secondaryClasses={secondaryClasses} setSecondaryClasses={setSecondaryClasses}
                />
              } />
              <Route path="/exams/secondary/:examId/:type/:stream" element={<ExamClassesModule t={t} students={students} setStudents={setStudents} allGrades={secondaryClasses} setAllGrades={setSecondaryClasses} exams={exams} setExams={setExams} />} />
              <Route path="/exams/:stage/:examId/:type/:grade" element={<ExamStudentModule t={t} students={students} exams={exams} setExams={setExams} subjects={subjects} setSubjects={setSubjects} />} />
              <Route path="/exams/secondary/:examId/:type/:stream/:grade" element={<ExamStudentModule t={t} students={students} exams={exams} setExams={setExams} subjects={subjects} setSubjects={setSubjects} />} />
              <Route path="/transcript/:studentId/:examId" element={<TranscriptView t={t} students={students} exams={exams} subjects={subjects} settings={settings} />} />
              <Route path="/batch-transcripts/:stage/:examId/:grade" element={<BatchTranscripts t={t} students={students} exams={exams} subjects={subjects} settings={settings} />} />
              <Route path="/batch-transcripts/:stage/:examId/:stream/:grade" element={<BatchTranscripts t={t} students={students} exams={exams} subjects={subjects} settings={settings} />} />
              <Route path="/master-sheet/:stage/:grade" element={<MasterSheet t={t} students={students} exams={exams} subjects={subjects} settings={settings} />} />
              <Route path="/master-sheet/:stage/:stream/:grade" element={<MasterSheet t={t} students={students} exams={exams} subjects={subjects} settings={settings} />} />

              {/* Support & Settings */}
              <Route path="/support" element={<CategoryLanding category="support" t={t} lang={lang} stages={stages} />} />
              <Route path="/notes" element={<NotesModule t={t} notes={notes} setNotes={setNotes} />} />
              <Route path="/settings" element={<SettingsModule t={t} settings={settings} setSettings={setSettings} />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
};


// Helper for dynamic colors
function hexToRgb(hex: string) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ?
    `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` :
    '37, 99, 235';
}

// Router component to decide between Streams or Classes for secondary
interface StageClassesWrapperProps {
  t: any;
  students: Student[];
  setStudents: any;
  lang: Language;
  allGrades: Record<string, string[]>;
  setAllGrades: any;
  stages: StageDefinition[];
  secondaryStreams: string[];
  setSecondaryStreams: any;
  secondaryClasses: Record<string, string[]>;
  setSecondaryClasses: any;
}

const StageClassesWrapper: React.FC<StageClassesWrapperProps> = (props) => {
  const { stage } = useParams<{ stage: EducationStage }>();

  if (stage === 'secondary') {
    return (
      <SecondaryStreamsModule
        t={props.t}
        students={props.students}
        lang={props.lang}
        streams={props.secondaryStreams}
        setStreams={props.setSecondaryStreams}
        classesByStream={props.secondaryClasses}
        setClassesByStream={props.setSecondaryClasses}
      />
    );
  }

  return (
    <StageClassesModule
      t={props.t}
      students={props.students}
      setStudents={props.setStudents}
      lang={props.lang}
      allGrades={props.allGrades}
      setAllGrades={props.setAllGrades}
      stages={props.stages}
    />
  );
};

interface ExamClassesWrapperProps {
  t: any;
  students: Student[];
  setStudents: any;
  lang: Language;
  allGrades: Record<string, string[]>;
  setAllGrades: any;
  exams: ExamRecord[];
  setExams: any;
  secondaryStreams: string[];
  setSecondaryStreams: React.Dispatch<React.SetStateAction<string[]>>;
  secondaryClasses: Record<string, string[]>;
  setSecondaryClasses: React.Dispatch<React.SetStateAction<Record<string, string[]>>>;
}

const ExamClassesWrapper: React.FC<ExamClassesWrapperProps> = (props) => {
  const { stage, type } = useParams<{ stage: EducationStage; type: string }>();

  if (stage === 'secondary') {
    return (
      <ExamStreamsModule
        t={props.t}
        students={props.students}
        lang={props.lang}
        streams={props.secondaryStreams}
        setStreams={props.setSecondaryStreams}
        classesByStream={props.secondaryClasses}
        setClassesByStream={props.setSecondaryClasses}
        exams={props.exams}
      />
    );
  }

  return (
    <ExamClassesModule
      t={props.t}
      students={props.students}
      setStudents={props.setStudents}
      allGrades={props.allGrades}
      setAllGrades={props.setAllGrades}
      exams={props.exams}
      setExams={props.setExams}
    />
  );
};

export default App;
