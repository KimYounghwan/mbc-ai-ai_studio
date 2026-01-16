
import React from 'react';
import { PlanningState, VideoLength, TargetGender, TargetAge } from '../types';
import { POPULAR_TOPICS } from '../constants';
import { Search, TrendingUp, Users, Clock } from 'lucide-react';

interface Props {
  state: PlanningState;
  update: (updates: Partial<PlanningState>) => void;
  onNext: () => void;
}

const PlanningStep: React.FC<Props> = ({ state, update, onNext }) => {
  return (
    <div className="flex flex-col gap-10">
      <section>
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <Clock className="text-indigo-400" /> 영상 길이 및 타겟 설정
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Length Selection */}
          <div className="space-y-4">
            <label className="text-slate-400 text-sm font-semibold uppercase tracking-wider">영상 길이</label>
            <div className="flex gap-4">
              {[
                { id: VideoLength.SHORT, label: '숏폼 (15-60초)', desc: 'TikTok, Reels, Shorts' },
                { id: VideoLength.LONG, label: '롱폼 (3-10분)', desc: 'YouTube 메인 영상' }
              ].map(opt => (
                <button
                  key={opt.id}
                  onClick={() => update({ length: opt.id })}
                  className={`flex-1 p-4 rounded-2xl border-2 transition-all text-left ${
                    state.length === opt.id 
                    ? 'border-indigo-500 bg-indigo-500/10' 
                    : 'border-slate-800 bg-slate-900 hover:border-slate-700'
                  }`}
                >
                  <div className={`font-bold ${state.length === opt.id ? 'text-indigo-400' : 'text-slate-200'}`}>{opt.label}</div>
                  <div className="text-xs text-slate-500 mt-1">{opt.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Target Selection */}
          <div className="space-y-4">
            <label className="text-slate-400 text-sm font-semibold uppercase tracking-wider">타겟 대상</label>
            <div className="flex gap-4">
              <select 
                value={state.gender}
                onChange={(e) => update({ gender: e.target.value as TargetGender })}
                className="flex-1 bg-slate-800 border border-slate-700 rounded-xl p-3 focus:ring-2 ring-indigo-500 outline-none"
              >
                <option value={TargetGender.ALL}>성별: 전체</option>
                <option value={TargetGender.MALE}>성별: 남성</option>
                <option value={TargetGender.FEMALE}>성별: 여성</option>
              </select>
              <select 
                value={state.age}
                onChange={(e) => update({ age: e.target.value as TargetAge })}
                className="flex-1 bg-slate-800 border border-slate-700 rounded-xl p-3 focus:ring-2 ring-indigo-500 outline-none"
              >
                {Object.values(TargetAge).map(age => (
                  <option key={age} value={age}>연령대: {age}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Topic Input */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Search className="text-indigo-400" /> 주제 입력
        </h2>
        <div className="relative group">
          <input 
            type="text"
            value={state.topic}
            onChange={(e) => update({ topic: e.target.value })}
            placeholder="제작하고 싶은 영상의 주제를 입력하세요 (예: 2024년 재테크 전망)"
            className="w-full bg-slate-800 border border-slate-700 rounded-2xl p-5 pl-6 pr-32 text-lg focus:ring-2 ring-indigo-500 outline-none transition-all group-hover:border-slate-600"
          />
          <button 
            disabled={!state.topic}
            className="absolute right-3 top-3 bottom-3 px-6 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold transition-all disabled:opacity-50"
          >
            검색
          </button>
        </div>
      </section>

      {/* Popular Topics */}
      <section className="space-y-4">
        <h3 className="text-slate-400 text-sm font-semibold uppercase tracking-wider flex items-center gap-2">
          <TrendingUp size={16} /> 인기 주제 검색 결과
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[300px] overflow-y-auto pr-2 pb-4">
          {POPULAR_TOPICS.map(topic => (
            <button
              key={topic.id}
              onClick={() => update({ topic: topic.title })}
              className={`p-4 rounded-xl border transition-all text-left flex flex-col gap-1 ${
                state.topic === topic.title
                ? 'border-indigo-500 bg-indigo-500/10'
                : 'border-slate-800 bg-slate-900/50 hover:border-slate-700'
              }`}
            >
              <span className="font-medium text-slate-200 line-clamp-1">{topic.title}</span>
              <span className="text-xs text-slate-500 flex items-center gap-1">
                <Users size={12} /> 예상 조회수 {topic.views}
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};

export default PlanningStep;
