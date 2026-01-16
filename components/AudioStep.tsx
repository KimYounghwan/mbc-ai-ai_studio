
import React, { useState } from 'react';
import { Scene, AudioState } from '../types';
import { VOICE_PRESETS } from '../constants';
// Import Upload from lucide-react to fix the missing icon error
import { Mic, Play, Pause, Volume2, Music, Loader2, Sparkles, SkipBack, SkipForward, Upload } from 'lucide-react';

interface Props {
  scenes: Scene[];
  state: AudioState;
  update: (updates: Partial<AudioState>) => void;
  updateScenes: (scenes: Scene[]) => void;
  onNext: () => void;
  onPrev: () => void;
}

const AudioStep: React.FC<Props> = ({ scenes, state, update, updateScenes, onNext, onPrev }) => {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [loadingId, setLoadingId] = useState<string | null>(null);

  const simulateTTS = (sceneId: string) => {
    setLoadingId(sceneId);
    setTimeout(() => {
      setLoadingId(null);
      updateScenes(scenes.map(s => s.id === sceneId ? { ...s, audioUrl: '#' } : s));
    }, 1500);
  };

  const handlePlay = (id: string) => {
    if (playingId === id) setPlayingId(null);
    else setPlayingId(id);
  };

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Mic className="text-indigo-400" /> 오디오 및 녹음 설정
          </h2>
          <p className="text-slate-400 text-sm mt-1">AI 성우 목소리를 선택하거나 직접 목소리를 녹음하여 생동감을 불어넣으세요.</p>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Presets Column */}
        <aside className="lg:col-span-1 space-y-6">
          <div className="bg-slate-800/40 p-6 rounded-3xl border border-slate-800 space-y-8">
            <div className="space-y-4">
              <label className="text-sm font-semibold text-slate-300">목소리 선택</label>
              <div className="space-y-2">
                {VOICE_PRESETS.map(voice => (
                  <button
                    key={voice.id}
                    onClick={() => update({ voicePreset: voice.id })}
                    className={`w-full flex items-center justify-between p-4 rounded-xl border-2 transition-all ${
                      state.voicePreset === voice.id
                      ? 'border-indigo-500 bg-indigo-500/10'
                      : 'border-slate-800 bg-slate-900/50 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${state.voicePreset === voice.id ? 'bg-indigo-500/20 text-indigo-400' : 'bg-slate-800 text-slate-500'}`}>
                        <Volume2 size={18} />
                      </div>
                      <div className="text-left">
                        <div className="font-bold text-sm">{voice.name}</div>
                        <div className="text-[10px] text-slate-500 uppercase tracking-wider">{voice.tone}</div>
                      </div>
                    </div>
                    <button className="text-slate-500 hover:text-white p-2">
                      <Play size={14} fill="currentColor" />
                    </button>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-sm font-semibold text-slate-300">낭독 속도 ({state.speed.toFixed(1)}x)</label>
              <input 
                type="range"
                min="0.8"
                max="1.5"
                step="0.1"
                value={state.speed}
                onChange={(e) => update({ speed: parseFloat(e.target.value) })}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-bold">
                <span>SLOW</span>
                <span>NORMAL</span>
                <span>FAST</span>
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t border-slate-800">
              <label className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                <Music size={16} className="text-indigo-400" /> 배경 음악 (BGM)
              </label>
              <select className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-sm focus:ring-2 ring-indigo-500 outline-none">
                <option>없음</option>
                <option>잔잔한 어쿠스틱</option>
                <option>활기찬 팝</option>
                <option>긴장감 넘치는 비트</option>
                <option>세련된 로파이(Lo-fi)</option>
              </select>
              <div className="flex items-center gap-3">
                <Volume2 size={16} className="text-slate-500" />
                <input 
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={state.bgmVolume}
                  onChange={(e) => update({ bgmVolume: parseFloat(e.target.value) })}
                  className="flex-grow h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                />
              </div>
            </div>
          </div>
        </aside>

        {/* Recording List Column */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex justify-between items-center bg-indigo-600/10 border border-indigo-500/20 p-4 rounded-2xl mb-4">
            <span className="text-sm font-medium text-indigo-300">모든 장면에 AI 성우 적용</span>
            <button 
              onClick={() => scenes.forEach(s => simulateTTS(s.id))}
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-all shadow-lg shadow-indigo-600/20"
            >
              <Sparkles size={16} /> 일괄 생성
            </button>
          </div>

          <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
            {scenes.map((scene, idx) => (
              <div key={scene.id} className="bg-slate-800/30 border border-slate-800 rounded-2xl p-4 flex flex-col gap-4 group hover:border-slate-700 transition-all">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded bg-slate-700 text-slate-300 flex items-center justify-center font-bold text-xs">
                      {idx + 1}
                    </span>
                    <span className="text-xs text-slate-500 font-bold uppercase tracking-widest">{scene.duration}초 분량</span>
                  </div>
                  <div className="flex gap-2">
                    <button className="p-2 text-slate-500 hover:text-white rounded-lg hover:bg-slate-800 transition-all">
                      <Mic size={18} />
                    </button>
                    <label className="p-2 text-slate-500 hover:text-white rounded-lg hover:bg-slate-800 cursor-pointer transition-all">
                      <Upload size={18} />
                      <input type="file" className="hidden" accept="audio/*" />
                    </label>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => scene.audioUrl ? handlePlay(scene.id) : simulateTTS(scene.id)}
                    disabled={loadingId === scene.id}
                    className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                      scene.audioUrl 
                      ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/20' 
                      : 'bg-slate-800 hover:bg-slate-700 text-indigo-400'
                    }`}
                  >
                    {loadingId === scene.id ? <Loader2 className="animate-spin" size={20} /> : (
                      playingId === scene.id ? <Pause size={20} fill="white" /> : <Play size={20} className="ml-1" fill={scene.audioUrl ? "white" : "none"} />
                    )}
                  </button>

                  <div className="flex-grow flex flex-col gap-2">
                    <p className="text-sm text-slate-300 line-clamp-1 italic">"{scene.text}"</p>
                    <div className="w-full h-8 bg-slate-900/50 rounded flex items-center px-3 overflow-hidden">
                       {/* Mock Waveform */}
                       <div className="flex items-end gap-[2px] h-4 w-full">
                         {Array.from({ length: 40 }).map((_, i) => (
                           <div 
                            key={i} 
                            className={`w-[2px] rounded-full transition-all duration-300 ${
                              playingId === scene.id ? 'bg-indigo-500 animate-[pulse_1s_infinite]' : (scene.audioUrl ? 'bg-slate-600' : 'bg-slate-800')
                            }`}
                            style={{ 
                              height: `${Math.random() * 100}%`,
                              animationDelay: `${i * 0.05}s`
                            }}
                           />
                         ))}
                       </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AudioStep;
