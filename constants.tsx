
import React from 'react';
import { TargetAge, TargetGender, VideoLength } from './types';
import { 
  Monitor, 
  Smartphone, 
  Square, 
  Layers, 
  Layout, 
  Type, 
  Music, 
  Mic, 
  Image as ImageIcon 
} from 'lucide-react';

export const POPULAR_TOPICS = [
  { id: 1, title: 'AI가 바꾸는 일상', views: '1.2M' },
  { id: 2, title: '초보자를 위한 홈트레이닝', views: '850K' },
  { id: 3, title: '직장인 재테크 꿀팁', views: '2.1M' },
  { id: 4, title: '세계 여행 베스트 10', views: '3.4M' },
  { id: 5, title: '고양이 귀여운 행동 의미', views: '5.2M' },
  { id: 6, title: '최신 스마트폰 리뷰', views: '980K' },
  { id: 7, title: '다이어트 식단 가이드', views: '1.5M' },
  { id: 8, title: '코딩 공부 시작하는 법', views: '720K' },
  { id: 9, title: '주말 데이트 코스 추천', views: '1.1M' },
  { id: 10, title: '미스터리 사건 분석', views: '2.8M' },
  { id: 11, title: '자취생 필수 꿀템', views: '1.3M' },
  { id: 12, title: '마음 챙김 명상 가이드', views: '640K' },
  { id: 13, title: '요즘 유행하는 메이크업', views: '1.9M' },
  { id: 14, title: '역사 속 흥미로운 이야기', views: '2.2M' },
  { id: 15, title: '캠핑 장비 추천', views: '880K' },
  { id: 16, title: '카페 브이로그 배경음악', views: '1.7M' },
  { id: 17, title: '언어 공부 효율적인 방법', views: '550K' },
  { id: 18, title: '자동차 튜닝 가이드', views: '1.1M' },
  { id: 19, title: '우주 신비 탐험', views: '4.1M' },
  { id: 20, title: '디지털 노마드의 삶', views: '920K' },
  { id: 21, title: '반려견 교육 기초', views: '1.4M' },
  { id: 22, title: '전국 맛집 탐방', views: '3.1M' },
  { id: 23, title: '인테리어 비포 에프터', views: '2.5M' },
  { id: 24, title: '주식 차트 보는 법', views: '1.2M' },
  { id: 25, title: '등산 코스 추천', views: '770K' },
  { id: 26, title: '심리학으로 본 연애', views: '1.8M' },
  { id: 27, title: '클래식 음악 입문', views: '450K' },
  { id: 28, title: '가드닝 초보 팁', views: '610K' },
  { id: 29, title: '축구 전술 분석', views: '2.3M' },
  { id: 30, title: '사진 잘 찍는 법', views: '1.5M' },
];

export const ASPECT_RATIOS = [
  { id: '1:1', label: '1:1 (정사각형)', icon: <Square size={20} /> },
  { id: '4:3', label: '4:3 (가로)', icon: <Layout size={20} /> },
  { id: '3:4', label: '3:4 (세로)', icon: <Layers size={20} /> },
  { id: '16:9', label: '16:9 (와이드)', icon: <Monitor size={20} /> },
  { id: '9:16', label: '9:16 (세로 영상)', icon: <Smartphone size={20} /> },
];

export const SCRIPT_STYLES = ['정보 전달형', '스토리텔링형', '유머형', '교육형'];
export const VOICE_PRESETS = [
  { id: 'male_deep', name: '남성 (진중한)', tone: 'Deep' },
  { id: 'female_soft', name: '여성 (부드러운)', tone: 'Soft' },
  { id: 'male_energetic', name: '남성 (활기찬)', tone: 'Energetic' },
  { id: 'female_bright', name: '여성 (밝은)', tone: 'Bright' },
];

export const INITIAL_STATE = {
  currentStep: 1,
  planning: {
    length: VideoLength.SHORT,
    gender: TargetGender.ALL,
    age: TargetAge.TWENTIES,
    topic: '',
  },
  script: {
    style: '정보 전달형',
    sceneCount: 6,
    scenes: [],
  },
  imagery: {
    aspectRatio: '16:9',
  },
  audio: {
    voicePreset: 'male_deep',
    speed: 1.0,
    bgmVolume: 0.3,
  },
  finalize: {
    subtitlesEnabled: true,
    maxCharsPerLine: 12,
    position: 'bottom' as const,
    style: 'Default',
  },
};
