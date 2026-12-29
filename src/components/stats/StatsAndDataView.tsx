import React, { useState } from 'react';
import {
  Chapter,
  DataVersion,
  KnowledgePoint,
  Question,
  StudyRecord,
  Subject,
} from '../../types';
import { AnalyticsPanel } from './AnalyticsPanel';
import { DataVersionCenter } from './DataVersionCenter';

interface StatsAndDataViewProps {
  subjects: Subject[];
  chapters: Chapter[];
  knowledgePoints: KnowledgePoint[];
  questions: Question[];
  studyRecords: StudyRecord[];
  versions: DataVersion[];
  initialSubTab?: 'analytics' | 'versions';
  onJumpKnowledge: (kpId: string) => void;
  onPracticeQuestions: (questionIds: string[], title: string) => void;
}

/** 学情统计 + 数据与版本中心 */
export const StatsAndDataView: React.FC<StatsAndDataViewProps> = ({
  subjects,
  chapters,
  knowledgePoints,
  questions,
  studyRecords,
  versions,
  initialSubTab = 'analytics',
  onJumpKnowledge,
  onPracticeQuestions,
}) => {
  const [subTab, setSubTab] = useState<'analytics' | 'versions'>(initialSubTab);

  return (
    <div className="animate-view-in space-y-3.5 px-4 pb-6 pt-3">
      <div className="glass-surface flex gap-1 rounded-2xl p-1">
        <button
          type="button"
          onClick={() => setSubTab('analytics')}
          className={`flex-1 rounded-xl py-2 text-xs font-semibold transition-all glass-press ${
            subTab === 'analytics'
              ? 'btn-liquid-primary text-white'
              : 'text-[var(--text-secondary)] hover:bg-black/[0.04]'
          }`}
        >
          掌握度统计
        </button>
        <button
          type="button"
          onClick={() => setSubTab('versions')}
          className={`flex-1 rounded-xl py-2 text-xs font-semibold transition-all glass-press ${
            subTab === 'versions'
              ? 'btn-liquid-primary text-white'
              : 'text-[var(--text-secondary)] hover:bg-black/[0.04]'
          }`}
        >
          版本与导入中心
        </button>
      </div>

      {subTab === 'analytics' ? (
        <AnalyticsPanel
          subjects={subjects}
          chapters={chapters}
          knowledgePoints={knowledgePoints}
          questions={questions}
          studyRecords={studyRecords}
          onJumpKnowledge={onJumpKnowledge}
          onPracticeQuestions={onPracticeQuestions}
        />
      ) : (
        <DataVersionCenter
          versions={versions}
          knowledgePoints={knowledgePoints}
          questions={questions}
        />
      )}
    </div>
  );
};
