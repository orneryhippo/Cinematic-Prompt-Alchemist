
export enum VideoStyle {
  CINEMATIC = 'Cinematic',
  ANIME = 'Anime',
  CYBERPUNK = 'Cyberpunk',
  DOCUMENTARY = 'Documentary',
  SURREAL = 'Surreal',
  NOIR = 'Noir'
}

export interface PromptResult {
  refinedPrompt: string;
  cameraInstructions: string;
  lightingAndColor: string;
  theme: string;
}

export interface EnhancementConfig {
  style: VideoStyle;
  aspectRatio: '16:9' | '9:16' | '1:1';
  intensity: number; // 1 to 5
}
