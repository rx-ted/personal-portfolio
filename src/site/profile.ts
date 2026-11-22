import resumeData from '../data/resume.json';

export type Palette =
  | 'slate'
  | 'forest'
  | 'sunset'
  | 'violet'
  | 'rose'
  | 'ocean'
  | 'mono';
export type StyleMode = 'soft' | 'flat';

export const profile = resumeData.profile;
