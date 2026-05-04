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
  plugins?: Array<'react'>;
  redirect404?: string[] | true;
  buildEnv?: Partial<BuildEnv>;
}
