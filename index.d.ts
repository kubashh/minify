export function minifyHtml(html: string): string;
export function minifyCss(css: string): string;
export function minifyJs(code: string, options: MinifyJsOptions): Promise<string>;

export type MinifyJsOptions = {
  dropConsole: boolean;
  inline: boolean;
  api: string[];
};
