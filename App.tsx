
import React, { useState, useCallback } from 'react';
import { 
  CheckCircle2, 
  ChevronRight, 
  ChevronLeft, 
  Sparkles,
  Layout as LayoutIcon,
  Video,
  Mic,
  Image as ImageIcon,
  Send,
  Loader2
} from 'lucide-react';
import { INITIAL_STATE } from './constants';
import { GlobalAppState, VideoLength, TargetGender, TargetAge } from './types';

// Step Components
import PlanningStep from './components/PlanningStep';
import ScriptStep from './components/ScriptStep';
import ImageryStep from './components/ImageryStep';
import AudioStep from './components/AudioStep';
import FinalStep from './components/FinalStep';

const STEPS = [
  { id: 1, name: '기획', icon: <Send size={20} /> },
  { id: 2, name: '대본', icon: <LayoutIcon size={20} /> },
  { id: 3, name: '이미지', icon: <ImageIcon size={20} /> },
  { id: 4, name: '녹음', icon: <Mic size={20} /> },
  { id: 5, name: '제작', icon: <Video size={20} /> },
];

export default function App() {
  const [state, setState] = useState<GlobalAppState>(INITIAL_STATE);
  const [loading, setLoading] = useState(false);

  const handleNext = () => {
    if (state.currentStep < 5) {
      setState(prev => ({ ...prev, currentStep: prev.currentStep + 1 }));
    }
  };

  const handlePrev = () => {
    if (state.currentStep > 1) {
      setState(prev => ({ ...prev, currentStep: prev.currentStep - 1 }));
    }
  };

  const updatePlanning = (updates: Partial<typeof state.planning>) => {
    setState(prev => ({ ...prev, planning: { ...prev.planning, ...updates } }));
  };

  const updateScript = (updates: Partial<typeof state.script>) => {
    setState(prev => ({ ...prev, script: { ...prev.script, ...updates } }));
  };

  const updateImagery = (updates: Partial<typeof state.imagery>) => {
    setState(prev => ({ ...prev, imagery: { ...prev.imagery, ...updates } }));
  };

  const updateAudio = (updates: Partial<typeof state.audio>) => {
    setState(prev => ({ ...prev, audio: { ...prev.audio, ...updates } }));
  };

  const updateFinalize = (updates: Partial<typeof state.finalize>) => {
    setState(prev => ({ ...prev, finalize: { ...prev.finalize, ...updates } }));
  };

  const renderStep = () => {
    switch (state.currentStep) {
      case 1:
        return <PlanningStep state={state.planning} update={updatePlanning} onNext={handleNext} />;
      case 2:
        return <ScriptStep planning={state.planning} state={state.script} update={updateScript} onNext={handleNext} onPrev={handlePrev} />;
      case 3:
        return <ImageryStep scenes={state.script.scenes} state={state.imagery} update={updateImagery} updateScenes={(scenes) => updateScript({ scenes })} onNext={handleNext} onPrev={handlePrev} />;
      case 4:
        return <AudioStep scenes={state.script.scenes} state={state.audio} update={updateAudio} updateScenes={(scenes) => updateScript({ scenes })} onNext={handleNext} onPrev={handlePrev} />;
      case 5:
        return <FinalStep scenes={state.script.scenes} planning={state.planning} audio={state.audio} imagery={state.imagery} state={state.finalize} update={updateFinalize} onPrev={handlePrev} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center bg-slate-950 text-slate-100 pb-20">
      {/* Header */}
      <header className="w-full max-w-5xl px-6 py-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2 text-2xl font-bold text-indigo-400">
          <Sparkles className="animate-pulse" />
          <span>AI Studio</span>
        </div>
        
        {/* Progress Tracker */}
        <nav className="flex items-center gap-2 sm:gap-4 overflow-x-auto pb-2 scrollbar-hide max-w-full">
          {STEPS.map((step) => (
            <div key={step.id} className="flex items-center gap-2">
              <div 
                className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all duration-300 ${
                  state.currentStep >= step.id 
                    ? 'border-indigo-500 bg-indigo-500/10 text-indigo-400' 
                    : 'border-slate-700 text-slate-500'
                } ${state.currentStep === step.id ? 'scale-110 shadow-[0_0_15px_rgba(99,102,241,0.5)]' : ''}`}
              >
                {state.currentStep > step.id ? <CheckCircle2 size={22} /> : step.icon}
              </div>
              <span className={`text-sm font-medium hidden sm:inline ${state.currentStep >= step.id ? 'text-indigo-300' : 'text-slate-500'}`}>
                {step.name}
              </span>
              {step.id < 5 && <div className={`w-4 h-0.5 sm:w-8 ${state.currentStep > step.id ? 'bg-indigo-500' : 'bg-slate-700'}`} />}
            </div>
          ))}
        </nav>
      </header>

      {/* Main Content Area */}
      <main className="w-full max-w-5xl px-4 flex-grow animate-in fade-in duration-500">
        <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-6 md:p-10 shadow-2xl backdrop-blur-sm min-h-[600px] flex flex-col">
          {renderStep()}
        </div>
      </main>

      {/* Persistent Navigation (Desktop version) */}
      <div className="fixed bottom-0 left-0 w-full bg-slate-900/80 backdrop-blur-md border-t border-slate-800 p-4 flex justify-center z-50">
        <div className="w-full max-w-5xl flex justify-between items-center px-4">
          <button
            onClick={handlePrev}
            disabled={state.currentStep === 1}
            className="flex items-center gap-2 px-6 py-3 rounded-xl border border-slate-700 hover:bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            <ChevronLeft size={20} />
            <span>이전</span>
          </button>
          
          <div className="text-sm text-slate-500 font-medium">
            Step {state.currentStep} of 5
          </div>

          <button
            onClick={handleNext}
            disabled={state.currentStep === 5 || (state.currentStep === 2 && state.script.scenes.length === 0)}
            className="flex items-center gap-2 px-8 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-30 disabled:cursor-not-allowed transition-all font-bold shadow-lg shadow-indigo-600/20"
          >
            <span>다음</span>
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
