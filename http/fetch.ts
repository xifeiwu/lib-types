type SimpleType = string | number | boolean;
export type UrlQuery = {[key: string]: SimpleType | Array<SimpleType>};

/**
 * All independent parts of url in format of JSON.
 * The advantage of this type is each part of url described seperately and easy for handling and compare.
 */
export interface UrlProps extends Partial<Pick<URL, 'href' | 'pathname' | 'hash'>> {
  /**
   * url is totally different from other properties which belongs to URL standard.
   * It stands for  href or pathname + query + hash in axios.
   * url will be used first than other properties
   */
  url?: string;
  /** Not use URL['origin'] as it is readonly */
  origin?: string;
  query?: UrlQuery;
  /**
   * variable in path, support the format:
   * '/v1.0/{groupId}/memeber/{useId}'
   * or
   * '/v1.0/:groupId/memeber/:useId'
   */
  pathnameParams?: {
    [key: string]: any;
  };
}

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
