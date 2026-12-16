import { bindings, defineConfig, triggers } from 'cf/config';

// Hand-converted from the old wrangler.jsonc when cf migrate could not yet
// generate this for SvelteKit (https://github.com/cloudflare/workers-sdk/issues/16114).
// This is the single source of deployment settings: production deploys run
// `cf deploy`, preview builds run `cf previews deploy` (Workers Builds).
export default defineConfig((ctx) => ({
  accountId: '0bf87e76fffe7554f4cbc045738e5dd5',
  worker: {
    name: 'porfirio-dev',
    compatibilityDate: '2026-10-06',
    compatibilityFlags: ['nodejs_compat', 'nodejs_als'],
    previewUrls: true,
    observability: {
      logs: {
        enabled: true,
        headSamplingRate: 1,
        invocationLogs: true,
        persist: true,
      },
      traces: {
        enabled: true,
        headSamplingRate: 1,
        persist: true,
      },
      issues: {
        enabled: true,
      },
    },
    // Previews don't support production route triggers: the preview gets its
    // own <preview>-porfirio-dev...workers.dev URL via previewUrls instead.
    triggers: ctx.isPreview
      ? []
      : [triggers.fetch({ pattern: 'porfirio.dev/*', zone: 'porfirio.dev' })],
    env: {
      ASSETS: bindings.assets(),
    },
  },
}));
