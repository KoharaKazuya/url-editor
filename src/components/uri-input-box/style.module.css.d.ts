declare namespace StyleCssNamespace {
  export interface IStyleCss {
    box: string;
    container: string;
    "copy-button": string;
    "visit-button": string;
    "visit-link": string;
  }
}

declare const StyleCssModule: StyleCssNamespace.IStyleCss;

export = StyleCssModule;
