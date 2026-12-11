/**
 * @idaria/plugin-llm-mistral — entry point.
 *
 * Mistral is an OpenAI-compatible provider, so it needs NO runtime provider
 * code: the kernel reads the `llm_provider` block from this plugin's
 * `manifest.yaml` at manifest-load time and registers Mistral (id, baseURL,
 * models) into the kernel-owned `LlmProviderCatalog` BEFORE any plugin
 * activates. That ordering is what lets the agent runtime resolve a Mistral
 * provider at its own activation regardless of plugin load order.
 *
 * `activate()` therefore only performs an optional sanity log — the provider is
 * already live by the time we get here. The administrator supplies the API key via
 * the Providers page of idaria Admin (vault key `provider:mistral/api_key`).
 */
import type { PluginContext } from '@idaria/plugin-api';

export interface MistralPluginHandle {
  close(): Promise<void>;
}

export async function activate(
  ctx: PluginContext,
): Promise<MistralPluginHandle> {
  ctx.log(
    '[plugin-llm-mistral] active — Mistral provider declared in manifest; ' +
      'set the API key on the Providers page of idaria Admin (provider:mistral/api_key).',
  );
  return {
    async close(): Promise<void> {
      ctx.log('[plugin-llm-mistral] deactivating');
    },
  };
}
