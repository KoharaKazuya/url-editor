declare namespace StyleCssNamespace {
  export interface IStyleCss {
    container: string;
    "drag-handle": string;
    item: string;
  }
}

declare const StyleCssModule: StyleCssNamespace.IStyleCss;

export = StyleCssModule;
