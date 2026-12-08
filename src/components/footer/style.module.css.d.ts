declare namespace StyleCssNamespace {
  export interface IStyleCss {
    field: string;
    footer: string;
    link: string;
  }
}

declare const StyleCssModule: StyleCssNamespace.IStyleCss;

export = StyleCssModule;
