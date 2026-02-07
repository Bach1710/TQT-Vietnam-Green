
export type ViewState = 'home' | 'north' | 'central' | 'south' | 'protection' | 'location-detail' | 'highlight-detail' | 'quiz';

export interface HighlightData {
  id: string;
  name: string;
  imageUrl: string;
  description: string; // Short summary
  fullDescription?: string; // Long detailed article
  subImages?: string[]; // Array of additional image URLs
  facts?: string[]; // Interesting facts or bullet points
  activityTip: string; // Specific advice for this spot
}

export interface LocationDetailContent {
  overview: string;
  history: string;
  ecology: string;
  bestTime: string;
  travelTips: string;
  ecoMessage: string;
}

export interface LocationData {
  id: string;
  name: string;
  shortDescription: string;
  imageUrl: string;
  highlights: HighlightData[]; 
  details: LocationDetailContent;
}

export interface RegionInfo {
  id: ViewState;
  title: string;
  subtitle: string;
  description: string;
  locations: LocationData[];
  colorTheme: string;
}

export interface EcoTip {
  title: string;
  content: string;
  iconName: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number; // Index of correct answer
  explanation: string;
}
