/** static info for CopyPlugin */

/**
 * Referred from lib/node/types
 */
interface PathInfoForRecur {
  /** filename */
  basename: string;
  /** relativePath to root dir */
  relativePath: string;
  depth: number;
}
/**
 * relativePath: path relative to root
 * baseName: one level filename, not include any child dir. like value return from path.basename
 */
// type FileFilter = (pathInfo: PathInfoForRecur) => boolean;

export interface StaticConfig {
  /** should be relative path of baseDir */
  from: string;
  filter?: (relativePath: string) => boolean;
  to?: string;
  /** describe the content of static file */
  description?: string;
}
/** static info for CopyPlugin */
export interface StaticInfo extends Pick<StaticConfig, 'from' | 'description' | 'filter'> {
  /**
   * relative url prefix to static files, will get default value in the following way:
   * 1. for project, to is STATIC_DIR
   * 2. for app, the value of to is STATIC_DIR + entryName
   * 3. use '' as final value if to is undefined
   */
  to: string;
  /** relative path to dist dir */
  files: string[];
}

export interface HtmlTemplateProps {
  title?: string;
  favicon?: string;
  body?: string;
}

/**
 * value of HtmlTemplate can be:
 * 1. full path to template file(Must ends with '.html')
 * 2. template content
 * 3. using default template file, and override some config
 */
export type HtmlTemplate = string | HtmlTemplateProps;

/**
 * config that can be used cross multiple apps
 */
export interface AppCommonConfig {
  htmlTemplate?: HtmlTemplate;
  /** static */
  staticConfigList?: Array<StaticConfig>;
}

/** AppConfig is for config, AppInfo is for use */
export interface AppConfig extends AppCommonConfig {
  /** name of entry: the name of .js and .css after */
  entryName: string;
  /** path for entry file: only support absolute path or path starts with ./ */
  entryFile: string;
}
/** AppInfo is the AppConfig after handle */
export interface AppInfo extends Omit<AppConfig, 'htmlTemplate' | 'staticConfigList'> {
  htmlTemplate?: string;
  staticInfoList?: Array<StaticInfo>;
}


/**
 * This type is referred from WebpackDevServer.Configuration
 */
interface DevConfig {
  /** will find a free port if value is undefined */
  port?: number;
  proxy?: Record<
    string,
    {
      target: string;
      changeOrigin?: boolean;
      pathRewrite?: (path: string, req: {parsedUrl: {pathname: string}}) => string;
    }
  >;
}
export interface StandardProjectConfig extends AppCommonConfig {
  name: string;
  /** Must be absolute path */
  baseDir: string;
  /** Must be absolute path */
  distDir: string;
  description?: string;
  /** used to pass variable to clint side */
  definePlugin?: {
    [key: string]: string;
  };
  /** alias to relative path */
  alias?: {
    [key: string]: string;
  };
  apps: Array<AppConfig>;
  dev: DevConfig;
}

/**
 * Used to config project
 */
export interface ProjectConfig extends Partial<StandardProjectConfig> {
  /** a map from entryName to dir path  */
  useEntryModelForDirs?: Record<string, string>;
}

/**
 * Info of project, their value comes from ProjectCOnfig
 */
export interface ProjectInfo extends Omit<
  StandardProjectConfig,
  'htmlTemplate' | 'staticConfigList' | 'apps'
> {
  name: string;
  baseDir: string;
  distDir: string;
  htmlTemplate: string;
  staticInfoList?: Array<StaticInfo>;
  apps: Array<AppInfo>;
}

export interface FeStaticFileInfo {
  text: string;
  href: string;
  attrs: {
    source: string;
  };
  file: string;
}
// declare global {
//   interface Window {
//     buildEnv: {
//       timestamp: number;
//     };
//     projectInfo: ProjectInfo;
//   }
// }
