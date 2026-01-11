export interface LogoConfig {
  prompt: string;
}

export interface GeneratedLogo {
  id: string;
  svgContent: string;
  config: LogoConfig;
  timestamp: number;
}

export type ExportFormat = 'svg' | 'png' | 'jpeg' | 'ico';