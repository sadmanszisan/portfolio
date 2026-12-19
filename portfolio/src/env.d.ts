/// <reference path="../.astro/types.d.ts" />

interface ImportMetaEnv {
  /** Form handler URL (Formspree, Basin, Web3Forms, your own edge function). */
  readonly PUBLIC_FORM_ENDPOINT?: string;
  /** Optional access key for providers that need one in the body (e.g. Web3Forms). */
  readonly PUBLIC_FORM_ACCESS_KEY?: string;
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}
