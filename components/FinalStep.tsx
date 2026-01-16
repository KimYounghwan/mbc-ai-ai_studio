
import React, { useState, useEffect } from 'react';
import { Scene, FinalState, PlanningState, AudioState, ImageryState } from '../types';
import { Video, Download, Play, Pause, Share2, Layers, Type, Sliders, Check, Loader2 } from 'lucide-react';

interface Props {
  scenes: Scene[];
  planning: PlanningState;
  audio: AudioState;
  imagery: ImageryState;
  state: FinalState;
  update: (updates: Partial<FinalState>) => void;
  onPrev: () => void;
}

const FinalStep: React.FC<Props> = ({ scenes, planning, audio, imagery, state, update, onPrev }) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const totalTime = scenes.reduce((acc, s) => acc + s.duration, 0);

  const startGeneration = () => {
    setIsGenerating(true);
    setProgress(0);
  };

  useEffect(() => {
    if (isGenerating && progress < 100) {
      const timer = setTimeout(() => setProgress(p => p + 1), 50);
      return () => clearTimeout(timer);
    } else if (progress === 100) {
      setTimeout(() => setIsGenerating(false), 500);
    }
  }, [isGenerating, progress]);

  // Video Preview Logic (Simulated)
  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime(t => {
          if (t >= totalTime) {
            setIsPlaying(false);
            return 0;
          }
          return t + 0.1;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying, totalTime]);

  const activeSceneIndex = scenes.findIndex((_, idx) => {
    const start = scenes.slice(0, idx).reduce((acc, s) => acc + s.duration, 0);
    const end = start + scenes[idx].duration;
    return currentTime >= start && currentTime < end;
  }) || 0;

  const currentScene = scenes[activeSceneIndex === -1 ? 0 : activeSceneIndex];

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Video className="text-indigo-400" /> 최종 영상 제작
          </h2>
          <p className="text-slate-400 text-sm mt-1">모든 조각이 모였습니다. 마지막 스타일을 확인하고 영상을 렌더링하세요.</p>
        </div>
        <button 
          onClick={startGeneration}
          disabled={isGenerating}
          className="flex items-center gap-2 px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 font-bold transition-all shadow-xl shadow-indigo-600/30 disabled:opacity-50"
        >
          {isGenerating ? <Loader2 className="animate-spin" /> : <Video size={20} />}
          {isGenerating ? '영상 렌더링 중...' : '최종 영상 생성하기'}
        </button>
      </header>

      {isGenerating && (
        <div className="fixed inset-0 bg-slate-950/90 backdrop-blur-xl z-[100] flex items-center justify-center p-6">
          <div className="w-full max-w-md space-y-8 text-center">
            <div className="relative inline-block">
              <div className="w-32 h-32 rounded-full border-4 border-slate-800 border-t-indigo-500 animate-spin" />
              <div className="absolute inset-0 flex items-center justify-center font-bold text-xl">
                {progress}%
              </div>
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-white">영상을 만드는 중입니다</h3>
              <p className="text-slate-400">배경 음악 믹싱, 자막 생성, 프레임 합성 중...</p>
            </div>
            <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-indigo-500 transition-all duration-300" 
                style={{ width: `${progress}%` }} 
              />
            </div>
            <p className="text-xs text-slate-500 animate-pulse">잠시만 기다려주세요. 멋진 영상이 곧 완성됩니다!</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Preview Player */}
        <div className="lg:col-span-3 space-y-4">
          <div className={`relative w-full overflow-hidden rounded-3xl bg-black shadow-2xl ${imagery.aspectRatio === '9:16' ? 'aspect-[9/16] max-h-[600px] mx-auto' : 'aspect-video'}`}>
            {currentScene?.imageUrl && (
              <img src={currentScene.imageUrl} alt="Preview" className="w-full h-full object-cover opacity-80" />
            )}
            
            {/* Subtitles Simulation */}
            {state.subtitlesEnabled && currentScene && (
              <div className={`absolute left-0 w-full px-10 text-center transition-all duration-300 ${
                state.position === 'top' ? 'top-10' : state.position === 'middle' ? 'top-1/2 -translate-y-1/2' : 'bottom-10'
              }`}>
                <div className="inline-block px-4 py-2 bg-black/60 backdrop-blur-sm rounded-lg border border-white/10 shadow-lg">
                  <p className="text-white font-bold leading-relaxed" style={{ fontSize: imagery.aspectRatio === '9:16' ? '1.2rem' : '1.5rem' }}>
                    {currentScene.text.length > state.maxCharsPerLine 
                      ? currentScene.text.substring(0, state.maxCharsPerLine) + '...'
                      : currentScene.text
                    }
                  </p>
                </div>
              </div>
            )}

            {/* Controls Overlay */}
            <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/80 to-transparent pt-12">
               <div className="flex items-center gap-4">
                 <button 
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="w-12 h-12 rounded-full bg-indigo-500 text-white flex items-center justify-center shadow-lg"
                 >
                   {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} className="ml-1" fill="currentColor" />}
                 </button>
                 <div className="flex-grow space-y-1">
                   <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                     <span>{Math.floor(currentTime / 60)}:{(Math.floor(currentTime) % 60).toString().padStart(2, '0')}</span>
                     <span>{Math.floor(totalTime / 60)}:{(totalTime % 60).toString().padStart(2, '0')}</span>
                   </div>
                   <div className="w-full h-1.5 bg-white/20 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-indigo-500" 
                        style={{ width: `${(currentTime / totalTime) * 100}%` }}
                      />
                   </div>
                 </div>
               </div>
            </div>
          </div>

          {/* Timeline View */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex gap-2 overflow-x-auto pb-6 scrollbar-hide">
            {scenes.map((scene, idx) => (
              <div 
                key={scene.id} 
                className={`flex-shrink-0 relative rounded-xl border-2 transition-all cursor-pointer ${
                  activeSceneIndex === idx ? 'border-indigo-500 scale-105 z-10' : 'border-slate-800 hover:border-slate-700'
                }`}
                style={{ width: `${scene.duration * 10}px`, minWidth: '80px' }}
                onClick={() => setCurrentTime(scenes.slice(0, idx).reduce((acc, s) => acc + s.duration, 0))}
              >
                <img src={scene.imageUrl} className="w-full h-12 object-cover rounded-lg opacity-40" />
                <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold">
                  Scene {idx + 1}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Export Settings */}
        <aside className="lg:col-span-2 space-y-6">
          <div className="bg-slate-800/40 border border-slate-800 rounded-3xl p-6 space-y-8">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <Sliders size={20} className="text-indigo-400" /> 자막 스타일 설정
            </h3>
            
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-slate-200">자막 표시</span>
                <span className="text-xs text-slate-500">영상 내 자막 활성화 여부</span>
              </div>
              <button 
                onClick={() => update({ subtitlesEnabled: !state.subtitlesEnabled })}
                className={`w-12 h-6 rounded-full transition-all relative ${state.subtitlesEnabled ? 'bg-indigo-600' : 'bg-slate-700'}`}
              >
                <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${state.subtitlesEnabled ? 'left-7' : 'left-1'}`} />
              </button>
            </div>

            <div className="space-y-4">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block">자막 위치</label>
              <div className="grid grid-cols-3 gap-2">
                {(['top', 'middle', 'bottom'] as const).map(pos => (
                  <button
                    key={pos}
                    onClick={() => update({ position: pos })}
                    className={`p-3 rounded-xl border text-sm font-medium transition-all ${
                      state.position === pos 
                      ? 'border-indigo-500 bg-indigo-500/10 text-indigo-400' 
                      : 'border-slate-700 hover:border-slate-600 text-slate-500'
                    }`}
                  >
                    {pos === 'top' ? '상단' : pos === 'middle' ? '중앙' : '하단'}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block">한 줄 최대 글자 수 ({state.maxCharsPerLine})</label>
              <input 
                type="range"
                min="5"
                max="25"
                step="1"
                value={state.maxCharsPerLine}
                onChange={(e) => update({ maxCharsPerLine: parseInt(e.target.value) })}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
            </div>

            <div className="pt-6 border-t border-slate-700 space-y-4">
               <button className="w-full flex items-center justify-between p-4 bg-slate-900 border border-slate-700 rounded-2xl hover:border-indigo-500 transition-all">
                  <div className="flex items-center gap-3">
                    <Download size={20} className="text-indigo-400" />
                    <span className="font-bold">MP4 다운로드</span>
                  </div>
                  <span className="text-xs text-slate-500">1080p FHD</span>
               </button>
               <button className="w-full flex items-center justify-between p-4 bg-slate-900 border border-slate-700 rounded-2xl hover:border-indigo-500 transition-all">
                  <div className="flex items-center gap-3">
                    <Share2 size={20} className="text-indigo-400" />
                    <span className="font-bold">프로젝트 공유하기</span>
                  </div>
               </button>
            </div>
          </div>

          <div className="p-6 bg-indigo-600/10 border border-indigo-500/20 rounded-3xl">
             <p className="text-xs text-indigo-300 leading-relaxed">
               <strong>Tip:</strong> 유튜브 쇼츠용으로 제작하시려면 이미지 생성 단계에서 9:16 비율을 선택하고, 자막 위치를 중앙 하단으로 설정하는 것이 좋습니다.
             </p>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default FinalStep;
