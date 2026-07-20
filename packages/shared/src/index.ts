export interface PlatformInfo {
  name: string;
  version: string;
  status: 'ready' | 'planning';
}

export const platformInfo: PlatformInfo = {
  name: 'AI Workspace',
  version: '0.1.0',
  status: 'ready',
};
