/* Ambient declarations for the browser globals this page relies on.

   The page loads React, the iONE design system and its own modules as plain
   <script> tags, so there are no imports to infer types from. These
   declarations exist so `tsc --noEmit` can still check the code for typos,
   unused bindings and undefined identifiers. */

declare const React: any;
declare const ReactDOM: any;

declare namespace JSX {
  interface IntrinsicElements {
    [tag: string]: any;
  }
  interface Element {}
  interface ElementClass {}
}

interface Window {
  /** iONE design-system components (Button, Badge, Card, Stat, Alert, Input, Select, Switch, Tabs). */
  IONEDesignSystem_ec7bc5: any;
  EZIcons: any;
  EZSections: any;
  EZConfigurator: any;
  EZConsultant: any;
  EZModel: typeof import('./model');
  EZI18n: {
    locales: Record<string, any>;
    defaultLocale: string;
    detect(): string;
    content(locale?: string): any;
    /** Deep-merge a locale over the default, so a partial translation works. */
    merge(base: any, over: any): any;
    available: string[];
  };
  EZ_CONTENT_EN: any;
  EZ_CONTENT_DE: any;
}
