declare namespace StyleCssNamespace {
  export interface IStyleCss {
    container: string;
    footer: string;
    header: string;
    main: string;
  }
}

declare const StyleCssModule: StyleCssNamespace.IStyleCss;

export = StyleCssModule;
