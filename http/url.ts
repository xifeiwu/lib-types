type SimpleType = string | number | boolean;
export type UrlQuery = {[key: string]: SimpleType | Array<SimpleType>};

/**
 * For the url, URL is the most standard for url description and modify on both client and server side,
 * but it's not very suitable for request options description, so we define this type UrlProps to describe
 * the url in request options in JSON format, for the properites of UrlProps:
 * 1. if href is provided, it will be used first than other properties
 * 2. for origin, it can contains pathname
 * 3. for pathname, it can contains variable parameters
 * One thing to notice is URL is more standard, we should convert UrlProps to URL before request.
 */
export interface UrlProps extends Partial<Pick<URL, 'href' | 'pathname' | 'hash'>> {
  /**
   * Not use URL['origin'] as its type because URL['origin'] is readonly
   * pathname can be part of origin
   */
  origin?: string;
  /**
   * variable in path, support the format:
   * '/v1.0/{groupId}/memeber/{useId}'
   * or
   * '/v1.0/:groupId/memeber/:useId'
   */
  pathnameParams?: {
    [key: string]: any;
  };
  /**
   * url is totally different from other properties which belongs to URL standard.
   * It stands for href or pathname + query + hash in axios.
   * url will be used first than other properties
   */
  // url?: string;/
  query?: UrlQuery;
}
