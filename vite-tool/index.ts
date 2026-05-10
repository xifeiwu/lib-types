export interface AppInfo {
  entryName: string;
  entryNames: string[];
  entryFile: string;
  staticInfoList: any[];
}

export interface ProjectInfo {
  apps: AppInfo[];
}

export interface BuildEnv {
  dateTime: string;
  name: string;
  commitId: string;
  [key: string]: any;
}

export interface CustomizeOptions {
  plugins?: Array<'react' | 'tailwindcss'>;
  redirect?: Record<string, Array<string | RegExp>>;
  buildEnv?: Partial<BuildEnv>;
}
