declare namespace StyleCssNamespace {
  export interface IStyleCss {
    card: string;
    message: string;
    title: string;
  }
}

declare const StyleCssModule: StyleCssNamespace.IStyleCss;

export = StyleCssModule;
