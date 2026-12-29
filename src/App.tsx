import React, { useEffect, useMemo, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, ensureSeeded } from './db/database';
import { MainTab, StudyRecord, SubjectId } from './types';
import { TopStatusBar } from './components/common/TopStatusBar';
import { BottomDock } from './components/common/BottomDock';
import { HomeView } from './components/home/HomeView';
import { SyllabusView } from './components/syllabus/SyllabusView';
import { PracticeHubView } from './components/practice/PracticeHubView';
import { QuizRunner } from './components/practice/QuizRunner';
import { MockExamRunner } from './components/practice/MockExamRunner';
import { ReviewHubView } from './components/review/ReviewHubView';
import { StatsAndDataView } from './components/stats/StatsAndDataView';

interface ActiveQuizState {
  questionIds: string[];
  title: string;
  mode: StudyRecord['mode'];
}

interface ActiveMockState {
  questionIds: string[];
  title: string;
  subjectId: SubjectId | 'all';
  durationMinutes: number;
}

/** 安全读写 localStorage（兼容隐私模式或受限 WebView） */
function readSavedTheme(): 'light' | 'dark' {
  try {
    return localStorage.getItem('easystudy-theme') === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

/** 川升工科 · 2027年四川省专升本工科类移动端液态玻璃学习应用主框架 */
export const App: React.FC = () => {
  const [ready, setReady] = useState(false);
  const [initError, setInitError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<MainTab>('home');
  const [theme, setTheme] = useState<'light' | 'dark'>(readSavedTheme);
  const [wideMode, setWideMode] = useState(false);

  const [syllabusSubject, setSyllabusSubject] = useState<SubjectId>('math');
  const [selectedKnowledgeId, setSelectedKnowledgeId] = useState<string | null>(null);
  const [practiceInitialTab, setPracticeInitialTab] = useState<
    'modes' | 'filter' | 'real_exam' | 'mock' | 'random'
  >('modes');
  const [practiceKey, setPracticeKey] = useState(0);
  const [reviewInitialTab, setReviewInitialTab] = useState<'wrong' | 'bookmarks' | 'plan'>('wrong');
  const [reviewKey, setReviewKey] = useState(0);
  const [statsInitialTab, setStatsInitialTab] = useState<'analytics' | 'versions'>('analytics');
  const [statsKey, setStatsKey] = useState(0);

  const [activeQuiz, setActiveQuiz] = useState<ActiveQuizState | null>(null);
  const [activeMock, setActiveMock] = useState<ActiveMockState | null>(null);

  const initDatabase = () => {
    setInitError(null);
    ensureSeeded()
      .then(() => setReady(true))
      .catch((err) => {
        setInitError(err instanceof Error ? err.message : '本地数据库初始化失败，请检查浏览器存储权限。');
      });
  };

  useEffect(() => {
    initDatabase();
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('easystudy-theme', theme);
    } catch {
      // 隐私模式或存储受限环境下静默忽略
    }
  }, [theme]);

  // Dexie 实时响应式数据订阅
  const subjects = useLiveQuery(() => db.subjects.toArray(), [], []);
  const chapters = useLiveQuery(() => db.chapters.toArray(), [], []);
  const knowledgePoints = useLiveQuery(() => db.knowledgePoints.toArray(), [], []);
  const questions = useLiveQuery(() => db.questions.toArray(), [], []);
  const studyRecords = useLiveQuery(() => db.studyRecords.toArray(), [], []);
  const wrongQuestions = useLiveQuery(() => db.wrongQuestions.toArray(), [], []);
  const bookmarks = useLiveQuery(() => db.bookmarks.toArray(), [], []);
  const notes = useLiveQuery(() => db.notes.toArray(), [], []);
  const versions = useLiveQuery(() => db.dataVersions.toArray(), [], []);
  const plans = useLiveQuery(() => db.studyPlans.toArray(), [], []);
  const tasks = useLiveQuery(() => db.planTasks.toArray(), [], []);

  const plan = plans[0];

  const dueWrongCount = useMemo(
    () => wrongQuestions.filter((w) => !w.resolved).length,
    [wrongQuestions]
  );

  const pendingCount = useMemo(() => {
    const qPending = questions.filter((q) => q.verificationStatus !== 'verified').length;
    const kpPending = knowledgePoints.filter((k) => k.verificationStatus !== 'verified').length;
    return qPending + kpPending;
  }, [questions, knowledgePoints]);

  // 通用跳转助手
  const openVersionCenter = () => {
    setActiveQuiz(null);
    setActiveMock(null);
    setStatsInitialTab('versions');
    setStatsKey((k) => k + 1);
    setActiveTab('stats');
  };

  const jumpToKnowledge = (kpId: string) => {
    const kp = knowledgePoints.find((k) => k.id === kpId);
    if (!kp) return;
    setActiveQuiz(null);
    setSyllabusSubject(kp.subjectId);
    setSelectedKnowledgeId(kpId);
    setActiveTab('syllabus');
  };

  const startQuiz = (
    questionIds: string[],
    title: string,
    mode: StudyRecord['mode'] = 'chapter'
  ) => {
    if (questionIds.length === 0) return;
    setActiveQuiz({ questionIds, title, mode });
  };

  const startMock = (
    questionIds: string[],
    title: string,
    subjectId: SubjectId | 'all',
    durationMinutes: number
  ) => {
    if (questionIds.length === 0) return;
    setActiveMock({ questionIds, title, subjectId, durationMinutes });
  };

  if (initError) {
    return (
      <div className="liquid-canvas flex min-h-dvh items-center justify-center p-6">
        <div className="glass-elevated w-full max-w-sm rounded-3xl px-6 py-6 text-center">
          <h1 className="text-base font-bold text-[var(--text-primary)]">本地存储初始化失败</h1>
          <p className="mt-2 break-words text-xs leading-relaxed text-[var(--text-secondary)]">
            {initError}
          </p>
          <button
            type="button"
            onClick={initDatabase}
            className="btn-liquid-primary mt-4 w-full rounded-xl py-2.5 text-xs font-semibold"
          >
            重试初始化
          </button>
        </div>
      </div>
    );
  }

  if (!ready || subjects.length === 0) {
    return (
      <div className="liquid-canvas flex min-h-dvh items-center justify-center p-6">
        <div className="glass-elevated rounded-3xl px-8 py-6 text-center">
          <div className="mx-auto h-9 w-9 animate-spin rounded-full border-3 border-[var(--accent-primary)] border-t-transparent" />
          <p className="mt-3 text-sm font-semibold text-[var(--text-primary)]">
            正在初始化 2027 四川专升本本地题库与考纲...
          </p>
        </div>
      </div>
    );
  }

  // 全屏刷题引擎
  if (activeQuiz) {
    const qMap = new Map(questions.map((q) => [q.id, q]));
    const quizList = activeQuiz.questionIds
      .map((id) => qMap.get(id))
      .filter((x): x is NonNullable<typeof x> => Boolean(x));
    return (
      <QuizRunner
        title={activeQuiz.title}
        mode={activeQuiz.mode}
        questions={quizList}
        chapters={chapters}
        knowledgePoints={knowledgePoints}
        bookmarks={bookmarks}
        versions={versions}
        onClose={() => setActiveQuiz(null)}
        onJumpKnowledge={jumpToKnowledge}
        onOpenVersionCenter={openVersionCenter}
      />
    );
  }

  // 全屏模拟考试引擎
  if (activeMock) {
    const qMap = new Map(questions.map((q) => [q.id, q]));
    const mockList = activeMock.questionIds
      .map((id) => qMap.get(id))
      .filter((x): x is NonNullable<typeof x> => Boolean(x));
    return (
      <MockExamRunner
        title={activeMock.title}
        subjectId={activeMock.subjectId}
        durationMinutes={activeMock.durationMinutes}
        questions={mockList}
        chapters={chapters}
        versions={versions}
        onClose={() => setActiveMock(null)}
        onOpenVersionCenter={openVersionCenter}
      />
    );
  }

  return (
    <div className="liquid-canvas min-h-dvh md:py-4">
      {/* 移动端全屏；桌面端默认为优雅的居中手机液态玻璃视图，可一键切换宽屏 */}
      <div
        className={`phone-frame mx-auto flex min-h-dvh flex-col transition-all duration-300 md:min-h-[calc(100dvh-2rem)] md:rounded-[2rem] md:overflow-x-clip ${
          wideMode ? 'max-w-4xl' : 'max-w-[460px]'
        }`}
      >
        <TopStatusBar
          activeTab={activeTab}
          theme={theme}
          wideMode={wideMode}
          onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
          onToggleWideMode={() => setWideMode((w) => !w)}
          onOpenVersionCenter={openVersionCenter}
          pendingCount={pendingCount}
        />

        <main className="flex-1 pb-24">
          {activeTab === 'home' && (
            <HomeView
              subjects={subjects}
              knowledgePoints={knowledgePoints}
              questions={questions}
              studyRecords={studyRecords}
              versions={versions}
              plan={plan}
              tasks={tasks}
              dueWrongCount={dueWrongCount}
              onSelectSubjectSyllabus={(sid) => {
                setSyllabusSubject(sid);
                setSelectedKnowledgeId(null);
                setActiveTab('syllabus');
              }}
              onStartQuickMode={(mode) => {
                const mapTab: Record<typeof mode, 'modes' | 'real_exam' | 'mock' | 'random'> = {
                  chapter: 'modes',
                  real_exam: 'real_exam',
                  mock: 'mock',
                  random: 'random',
                };
                setPracticeInitialTab(mapTab[mode]);
                setPracticeKey((k) => k + 1);
                setActiveTab('practice');
              }}
              onOpenVersionCenter={openVersionCenter}
              onOpenReviewPlan={() => {
                setReviewInitialTab('plan');
                setReviewKey((k) => k + 1);
                setActiveTab('review');
              }}
              onOpenWrongBook={() => {
                setReviewInitialTab('wrong');
                setReviewKey((k) => k + 1);
                setActiveTab('review');
              }}
            />
          )}

          {activeTab === 'syllabus' && (
            <SyllabusView
              subjects={subjects}
              chapters={chapters}
              knowledgePoints={knowledgePoints}
              questions={questions}
              studyRecords={studyRecords}
              bookmarks={bookmarks}
              versions={versions}
              selectedSubjectId={syllabusSubject}
              onChangeSubject={(id) => {
                setSyllabusSubject(id);
                setSelectedKnowledgeId(null);
              }}
              selectedKnowledgeId={selectedKnowledgeId}
              onSelectKnowledge={setSelectedKnowledgeId}
              onPracticeQuestions={(ids, title) => startQuiz(ids, title, 'chapter')}
              onOpenVersionCenter={openVersionCenter}
            />
          )}

          {activeTab === 'practice' && (
            <PracticeHubView
              key={practiceKey}
              subjects={subjects}
              chapters={chapters}
              knowledgePoints={knowledgePoints}
              questions={questions}
              initialSubTab={practiceInitialTab}
              onStartQuiz={startQuiz}
              onStartMock={startMock}
              onOpenVersionCenter={openVersionCenter}
            />
          )}

          {activeTab === 'review' && (
            <ReviewHubView
              key={reviewKey}
              subjects={subjects}
              questions={questions}
              knowledgePoints={knowledgePoints}
              wrongQuestions={wrongQuestions}
              bookmarks={bookmarks}
              notes={notes}
              plan={plan}
              tasks={tasks}
              initialSubTab={reviewInitialTab}
              onStartWrongRetry={(ids, title) => startQuiz(ids, title, 'wrong_retry')}
              onJumpKnowledge={jumpToKnowledge}
            />
          )}

          {activeTab === 'stats' && (
            <StatsAndDataView
              key={statsKey}
              subjects={subjects}
              chapters={chapters}
              knowledgePoints={knowledgePoints}
              questions={questions}
              studyRecords={studyRecords}
              versions={versions}
              initialSubTab={statsInitialTab}
              onJumpKnowledge={jumpToKnowledge}
              onPracticeQuestions={(ids, title) => startQuiz(ids, title, 'chapter')}
            />
          )}
        </main>

        <BottomDock
          activeTab={activeTab}
          wideMode={wideMode}
          onChange={(tab) => {
            setActiveTab(tab);
            if (tab !== 'syllabus') setSelectedKnowledgeId(null);
          }}
          dueWrongCount={dueWrongCount}
        />
      </div>
    </div>
  );
};

export default App;
