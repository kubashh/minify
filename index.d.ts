export function minifyHtml(html: string, options?: MinifyHtmlOptions): string;
export function minifyCss(css: string, options?: MinifyCssOptions): string;
export function minifyJs(code: string, options?: MinifyJsOptions): Promise<string>;

export type MinifyHtmlOptions = {
  dropCrossorigin: boolean; // default: false
};

export type MinifyCssOptions = {
  inlineVariables: boolean; // default: true
};

export type MinifyJsOptions = {
  dropConsole: boolean; // default: true
  inline: boolean; // default: true
  api: string[]; // default: []
};
