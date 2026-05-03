export interface AppInfo {
  entryName: string;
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
  env?: 'dev' | 'production';
  plugins?: Array<'react'>;
  buildEnv?: Partial<BuildEnv>;
}
