declare namespace StyleCssNamespace {
  export interface IStyleCss {
    field: string;
    input: string;
    label: string;
  }
}

declare const StyleCssModule: StyleCssNamespace.IStyleCss;

export = StyleCssModule;
