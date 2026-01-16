
import React, { useState } from 'react';
import { ScriptState, PlanningState, Scene } from '../types';
import { SCRIPT_STYLES } from '../constants';
import { generateScript } from '../services/geminiService';
// Import Layout as LayoutIcon to fix the missing icon error
import { Sparkles, Loader2, Plus, Trash2, Edit2, Clock, Layout as LayoutIcon } from 'lucide-react';

interface Props {
  planning: PlanningState;
  state: ScriptState;
  update: (updates: Partial<ScriptState>) => void;
  onNext: () => void;
  onPrev: () => void;
}

const ScriptStep: React.FC<Props> = ({ planning, state, update, onNext, onPrev }) => {
  const [generating, setGenerating] = useState(false);

  const handleGenerate = async () => {
    setGenerating(true);
    try {
      const scenes = await generateScript(planning, state.style, state.sceneCount);
      update({ scenes });
    } finally {
      setGenerating(false);
    }
  };

  const updateSceneText = (id: string, text: string) => {
    update({
      scenes: state.scenes.map(s => s.id === id ? { ...s, text } : s)
    });
  };

  const deleteScene = (id: string) => {
    update({ scenes: state.scenes.filter(s => s.id !== id) });
  };

  const totalDuration = state.scenes.reduce((acc, s) => acc + s.duration, 0);

  return (
    <div className="flex flex-col gap-8">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Sparkles className="text-indigo-400" /> AI 대본 생성
          </h2>
          <p className="text-slate-400 text-sm mt-1">"{planning.topic}" 주제로 대본을 생성합니다.</p>
        </div>
        <div className="text-right">
          <div className="text-slate-500 text-xs uppercase font-bold tracking-widest">예상 총 시간</div>
          <div className="text-2xl font-mono text-indigo-400">{Math.floor(totalDuration / 60)}:{(totalDuration % 60).toString().padStart(2, '0')}</div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Settings Panel */}
        <aside className="lg:col-span-1 space-y-6">
          <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 space-y-6">
            <div className="space-y-3">
              <label className="text-sm font-semibold text-slate-300">대본 스타일</label>
              <select 
                value={state.style}
                onChange={(e) => update({ style: e.target.value })}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 focus:ring-2 ring-indigo-500 outline-none"
              >
                {SCRIPT_STYLES.map(style => (
                  <option key={style} value={style}>{style}</option>
                ))}
              </select>
            </div>

            <div className="space-y-3">
              <label className="text-sm font-semibold text-slate-300">장면 개수 ({state.sceneCount})</label>
              <input 
                type="range"
                min="3"
                max="12"
                step="1"
                value={state.sceneCount}
                onChange={(e) => update({ sceneCount: parseInt(e.target.value) })}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
              <div className="flex justify-between text-xs text-slate-500">
                <span>3개</span>
                <span>12개</span>
              </div>
            </div>

            <button 
              onClick={handleGenerate}
              disabled={generating}
              className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/20 transition-all"
            >
              {generating ? <Loader2 className="animate-spin" /> : <Sparkles size={18} />}
              {state.scenes.length > 0 ? '대본 다시 생성' : '대본 생성하기'}
            </button>
          </div>
        </aside>

        {/* Script Editor Panel */}
        <div className="lg:col-span-3 space-y-4">
          {state.scenes.length === 0 ? (
            <div className="h-full min-h-[400px] border-2 border-dashed border-slate-800 rounded-3xl flex flex-col items-center justify-center text-slate-600 gap-4">
              <div className="p-6 rounded-full bg-slate-900">
                <LayoutIcon size={48} />
              </div>
              <p className="text-center px-10">설정을 완료한 후 대본 생성 버튼을 눌러주세요.<br/>AI가 최적의 대본을 작성해드립니다.</p>
            </div>
          ) : (
            <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
              {state.scenes.map((scene, idx) => (
                <div key={scene.id} className="group relative bg-slate-800/40 border border-slate-700 hover:border-indigo-500/50 rounded-2xl p-5 transition-all">
                  <div className="flex justify-between items-center mb-3">
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-bold text-sm">
                        {idx + 1}
                      </span>
                      <span className="text-slate-400 text-xs font-bold uppercase tracking-widest flex items-center gap-1">
                        <Clock size={12} /> {scene.duration}초
                      </span>
                    </div>
                    <button 
                      onClick={() => deleteScene(scene.id)}
                      className="text-slate-600 hover:text-red-400 p-2 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <textarea 
                    value={scene.text}
                    onChange={(e) => updateSceneText(scene.id, e.target.value)}
                    className="w-full bg-transparent border-none focus:ring-0 text-slate-200 resize-none min-h-[80px]"
                    placeholder="대본 내용을 입력하세요..."
                  />
                  <div className="mt-2 text-[10px] text-slate-500 flex justify-end">
                    {scene.text.length} 자
                  </div>
                </div>
              ))}
              <button 
                className="w-full py-4 border-2 border-dashed border-slate-800 hover:border-slate-700 rounded-2xl text-slate-500 flex items-center justify-center gap-2 transition-all"
                onClick={() => {
                  const newId = `scene-${Date.now()}`;
                  update({ scenes: [...state.scenes, { id: newId, text: '', duration: 5 }] });
                }}
              >
                <Plus size={18} /> 장면 추가하기
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ScriptStep;
