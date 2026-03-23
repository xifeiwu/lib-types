import {HttpRequestOptions, HttpResponseInfo} from './fetch';

export enum HttpDebugServerPath {
  echo = '/api/echo',
  customResponse = '/api/custom-response',
  empty = '/api/empty',
  env = '/api/env',
  stop = '/api/stop',
}

/**
 * Custom how to handle response on server side
 */
export interface CustomizeResponseOptions extends Partial<HttpResponseInfo<Record<string, any>>> {
  delayMs?: number | string;
}
export interface ROofCustomResponse extends HttpRequestOptions {
  method: 'post';
  pathname: HttpDebugServerPath.customResponse;
  data?: CustomizeResponseOptions;
}
