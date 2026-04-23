import type {UrlProps} from './url';

type HttpMethodVerb = 'get' | 'post' | 'put' | 'delete' | 'patch' | 'options' | 'head';

export interface HttpRequestOptions<Payload = any> extends UrlProps {
  method?: HttpMethodVerb | Uppercase<HttpMethodVerb>;
  headers?: Record<string, string | string[] | undefined>;
  data?: Payload;
  timeout?: number;
}

export interface HttpResponseFirstLineInfo {
  httpVersion: string;
  statusCode: number;
  statusMessage: string;
}

export interface HttpResponseHeaderPartInfo extends HttpResponseFirstLineInfo {
  headers?: Record<string, string | string[] | undefined>;
}

export interface HttpResponseInfo<DataType = any> extends HttpResponseHeaderPartInfo {
  data?: DataType;
}
