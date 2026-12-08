declare namespace StyleCssNamespace {
  export interface IStyleCss {
    checked: string;
    input: string;
    label: string;
    text: string;
  }
}

declare const StyleCssModule: StyleCssNamespace.IStyleCss;

export = StyleCssModule;
