declare namespace StyleCssNamespace {
  export interface IStyleCss {
    "append-button": string;
    entry: string;
    key: string;
    "remove-button": string;
    value: string;
  }
}

declare const StyleCssModule: StyleCssNamespace.IStyleCss;

export = StyleCssModule;
