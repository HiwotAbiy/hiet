
export enum AppState {
  INITIAL = 'INITIAL',
  ASKING = 'ASKING',
  ACCEPTED = 'ACCEPTED',
  GENERATING_LETTER = 'GENERATING_LETTER'
}

export interface PoemParams {
  bestieName: string;
  reason: string;
  vibe: 'silly' | 'sweet' | 'dramatic';
}
