import React from 'react';

export enum Region {
  INTERNATIONAL = 'International',
  MOROCCO = 'Morocco',
  EUROPE = 'Europe'
}

export enum Language {
  EN = 'EN',
  FR = 'FR'
}

export interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  problem: string;
  solution: string;
  achievements: string[];
}

export interface Skill {
  name: string;
  icon: React.ReactNode;
  category: 'Frontend' | 'Backend' | 'Database' | 'DevTools';
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}