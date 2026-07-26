declare const __ENV: Record<string, string | undefined>;

declare module 'k6' {
  export function sleep(seconds: number): void;
  export function check(res: any, checks: Record<string, (r: any) => boolean>): void;
  export function group(name: string, fn: () => void): void;
}

declare module 'k6/http' {
  const http: {
    get(url: string): { status: number };
  };

  export default http;
}

declare module 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js' {
  export function htmlReport(data: unknown): string;
}
