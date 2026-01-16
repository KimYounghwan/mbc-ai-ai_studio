
import React, { useState } from 'react';
import { Scene, ImageryState } from '../types';
import { ASPECT_RATIOS } from '../constants';
import { generateSceneImage } from '../services/geminiService';
import { ImageIcon, Loader2, RefreshCw, Upload, Sparkles, Box } from 'lucide-react';

interface Props {
  scenes: Scene[];
  state: ImageryState;
  update: (updates: Partial<ImageryState>) => void;
  updateScenes: (scenes: Scene[]) => void;
  onNext: () => void;
  onPrev: () => void;
}

const ImageryStep: React.FC<Props> = ({ scenes, state, update, updateScenes, onNext, onPrev }) => {
  const [loadingMap, setLoadingMap] = useState<Record<string, boolean>>({});

  const generateImage = async (sceneId: string) => {
    const scene = scenes.find(s => s.id === sceneId);
    if (!scene) return;

    setLoadingMap(prev => ({ ...prev, [sceneId]: true }));
    try {
      const url = await generateSceneImage(scene.imagePrompt || scene.text, state.aspectRatio);
      updateScenes(scenes.map(s => s.id === sceneId ? { ...s, imageUrl: url } : s));
    } finally {
      setLoadingMap(prev => ({ ...prev, [sceneId]: false }));
    }
  };

  const handleAllGenerate = async () => {
    const promises = scenes.map(scene => generateImage(scene.id));
    await Promise.all(promises);
  };

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <ImageIcon className="text-indigo-400" /> 시각 이미지 생성
          </h2>
          <p className="text-slate-400 text-sm mt-1">각 장면의 대본에 어울리는 이미지를 AI로 생성하거나 직접 업로드하세요.</p>
        </div>
        <button 
          onClick={handleAllGenerate}
          className="flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 font-bold transition-all shadow-lg shadow-indigo-600/20"
        >
          <Sparkles size={18} /> 전체 이미지 자동 생성
        </button>
      </header>

      {/* Aspect Ratio Selector */}
      <div className="flex flex-wrap gap-4 p-4 bg-slate-800/30 rounded-2xl border border-slate-800">
        <span className="w-full text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 block">영상 화면 비율</span>
        {ASPECT_RATIOS.map(ratio => (
          <button
            key={ratio.id}
            onClick={() => update({ aspectRatio: ratio.id })}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl border transition-all ${
              state.aspectRatio === ratio.id 
              ? 'border-indigo-500 bg-indigo-500/10 text-indigo-400' 
              : 'border-slate-700 hover:border-slate-600 text-slate-400'
            }`}
          >
            {ratio.icon}
            <span className="text-sm font-medium">{ratio.label}</span>
          </button>
        ))}
      </div>

      {/* Imagery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {scenes.map((scene, idx) => (
          <div key={scene.id} className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden group flex flex-col h-full">
            <div className="relative aspect-video bg-slate-800 flex items-center justify-center">
              {loadingMap[scene.id] ? (
                <div className="flex flex-col items-center gap-3">
                  <Loader2 className="animate-spin text-indigo-400" size={32} />
                  <span className="text-xs text-slate-400 animate-pulse">이미지 생성 중...</span>
                </div>
              ) : scene.imageUrl ? (
                <img src={scene.imageUrl} alt={`Scene ${idx + 1}`} className="w-full h-full object-cover" />
              ) : (
                <div className="flex flex-col items-center gap-2 text-slate-600">
                  <ImageIcon size={40} />
                  <span className="text-xs">이미지 없음</span>
                </div>
              )}
              
              <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                <button 
                  onClick={() => generateImage(scene.id)}
                  className="p-3 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full text-white transition-all"
                  title="다시 생성"
                >
                  <RefreshCw size={20} />
                </button>
                <label className="p-3 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full text-white cursor-pointer transition-all">
                  <Upload size={20} />
                  <input type="file" className="hidden" accept="image/*" />
                </label>
              </div>
              
              <div className="absolute top-4 left-4 w-8 h-8 rounded-lg bg-indigo-600/90 backdrop-blur-sm text-white flex items-center justify-center font-bold text-sm">
                {idx + 1}
              </div>
            </div>

            <div className="p-5 flex-grow flex flex-col gap-3">
              <p className="text-xs text-slate-400 line-clamp-2 italic leading-relaxed">
                "{scene.text}"
              </p>
              <div className="mt-auto pt-3 border-t border-slate-800">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2">프롬프트 수정</label>
                <textarea 
                  className="w-full bg-slate-800/50 border border-slate-700 rounded-lg p-2 text-xs text-slate-300 focus:ring-1 ring-indigo-500 outline-none resize-none"
                  value={scene.imagePrompt}
                  rows={2}
                  onChange={(e) => updateScenes(scenes.map(s => s.id === scene.id ? { ...s, imagePrompt: e.target.value } : s))}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ImageryStep;
