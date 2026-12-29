import React, { useState } from 'react';
import {
  Bookmark,
  KnowledgePoint,
  Note,
  PlanTask,
  Question,
  StudyPlan,
  Subject,
  WrongQuestion,
} from '../../types';
import { WrongBookPanel } from './WrongBookPanel';
import { BookmarksNotesPanel } from './BookmarksNotesPanel';
import { StudyPlanPanel } from './StudyPlanPanel';

interface ReviewHubViewProps {
  subjects: Subject[];
  questions: Question[];
  knowledgePoints: KnowledgePoint[];
  wrongQuestions: WrongQuestion[];
  bookmarks: Bookmark[];
  notes: Note[];
  plan?: StudyPlan;
  tasks: PlanTask[];
  initialSubTab?: 'wrong' | 'bookmarks' | 'plan';
  onStartWrongRetry: (questionIds: string[], title: string) => void;
  onJumpKnowledge: (kpId: string) => void;
}

/** 复习中心：错题本 / 收藏与笔记 / 复习计划 */
export const ReviewHubView: React.FC<ReviewHubViewProps> = ({
  subjects,
  questions,
  knowledgePoints,
  wrongQuestions,
  bookmarks,
  notes,
  plan,
  tasks,
  initialSubTab = 'wrong',
  onStartWrongRetry,
  onJumpKnowledge,
}) => {
  const [subTab, setSubTab] = useState<'wrong' | 'bookmarks' | 'plan'>(initialSubTab);

  return (
    <div className="animate-view-in space-y-3.5 px-4 pb-6 pt-3">
      <div className="glass-surface flex gap-1 rounded-2xl p-1">
        {(
          [
            { id: 'wrong', label: `错题本 (${wrongQuestions.filter((w) => !w.resolved).length})` },
            { id: 'bookmarks', label: '收藏与笔记' },
            { id: 'plan', label: '复习计划' },
          ] as { id: typeof subTab; label: string }[]
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setSubTab(tab.id)}
            className={`flex-1 rounded-xl py-2 text-[11.5px] font-semibold transition-all glass-press ${
              subTab === tab.id
                ? 'btn-liquid-primary text-white'
                : 'text-[var(--text-secondary)] hover:bg-black/[0.04]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {subTab === 'wrong' && (
        <WrongBookPanel
          subjects={subjects}
          questions={questions}
          wrongQuestions={wrongQuestions}
          onStartRetry={onStartWrongRetry}
        />
      )}

      {subTab === 'bookmarks' && (
        <BookmarksNotesPanel
          subjects={subjects}
          questions={questions}
          knowledgePoints={knowledgePoints}
          bookmarks={bookmarks}
          notes={notes}
          onPracticeSingle={(qId, title) => onStartWrongRetry([qId], title)}
          onJumpKnowledge={onJumpKnowledge}
        />
      )}

      {subTab === 'plan' && (
        <StudyPlanPanel subjects={subjects} plan={plan} tasks={tasks} />
      )}
    </div>
  );
};
