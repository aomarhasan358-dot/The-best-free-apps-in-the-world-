
export enum AppView {
  CHAT = 'chat',
  LIVE = 'live',
  IMAGE = 'image',
  ACADEMIC = 'academic',
  LEGAL = 'legal',
  ZEN = 'zen',
  FAITH_CENTER = 'faith_center',
  RECIPE_BOOK = 'recipe_book',
  PHONE_SYSTEM = 'phone_system',
  PANDA_LABS = 'panda_labs',
  TRANSLATE = 'translate',
  CALISTHENICS = 'calisthenics'
}

export interface Message {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}
