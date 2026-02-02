import { create } from 'zustand';
import type { SentimentData, SocialChannel } from '@/types';

interface SentimentState {
  sentiment: SentimentData;
  channels: SocialChannel[];
}

const initialChannels: SocialChannel[] = [
  { 
    id: '1',
    name: 'Twitter / X', 
    platform: 'twitter', 
    status: 'active', 
    mentionCount: 1247,
    lastUpdate: new Date(),
  },
  { 
    id: '2',
    name: 'Instagram', 
    platform: 'instagram', 
    status: 'active', 
    mentionCount: 892,
    lastUpdate: new Date(),
  },
  { 
    id: '3',
    name: 'Facebook', 
    platform: 'facebook', 
    status: 'active', 
    mentionCount: 634,
    lastUpdate: new Date(),
  },
  { 
    id: '4',
    name: '156 Municipal', 
    platform: 'phone', 
    status: 'active', 
    mentionCount: 423,
    lastUpdate: new Date(),
  },
];

export const useSentimentStore = create<SentimentState>(() => ({
  sentiment: {
    positive: 34,
    neutral: 41,
    negative: 25,
    totalMentions: 3196,
    trend: 'stable',
  },
  channels: initialChannels,
}));
