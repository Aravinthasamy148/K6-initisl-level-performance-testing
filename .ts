declare module 'k6' {
  export function sleep(seconds: number): void;
}

declare module 'k6/http' {
  export function get(url: string): unknown;
}

declare module 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js' {
  export function htmlReport(data: unknown): string;
}
