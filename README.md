<div align="center">

# @idaria/plugin-llm-mistral

### Run your idaria agents on Mistral, hosted in the EU.

A signed idaria plugin that adds Mistral as a provider you pick on the Providers page of idaria Admin. Mistral is hosted in the EU (France), so there is no third-country transfer for the prompt data. Declarative: no runtime code, the model list ships in the manifest.

[![License: MIT](https://img.shields.io/badge/License-MIT-black.svg)](LICENSE)
[![Built for idaria](https://img.shields.io/badge/built%20for-idaria-2496ED.svg)](https://github.com/byte5ai/idaria)
[![TypeScript](https://img.shields.io/badge/built%20with-TypeScript-3178C6.svg?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

[**Main repo**](https://github.com/byte5ai/idaria) · [**Website**](https://idaria.ai) · [**idaria Hub**](https://hub.idaria.ai) · [**Models**](#models) · [**Install**](#install)

🇩🇪 Diese Anleitung gibt es auch [auf Deutsch](./README.de.md).

</div>

---

idaria is a self-hostable agentic OS: compose multi-agent teams from signed plugins, run them on your own machine, and get an auditable trail for every action. This plugin makes Mistral one of the model providers those agents can run on. Mistral is hosted in the EU (France), so the prompt data stays in the EU with no third-country transfer. Main repo: [byte5ai/idaria](https://github.com/byte5ai/idaria).

## Models

| Model | Class |
| --- | --- |
| Mistral Large 3 | frontier |
| Mistral Medium 3.5 | balanced |
| Mistral Small 4 | fast |

Agents ask for a class (`fast`, `balanced`, `frontier`). idaria maps the class to the model, so an agent never hard-codes one.

## How it works in idaria

A model plugin (kind `model`); only the kernel's model gateway calls it. It is a declarative provider plugin, so it ships no runtime provider code. The idaria kernel reads the `llm_provider` block from `manifest.yaml` (id, base URL, models) when the plugin loads, before any agent activates, and registers it as a provider in the model list. Mistral speaks the OpenAI-compatible wire format, so idaria drives it through its built-in OpenAI-compatible adapter. The manifest flags the provider as EU-hosted, so the Providers page of idaria Admin shows the matching data-protection note.

## Install

1. Install from the [idaria Hub](https://hub.idaria.ai) in idaria Admin (Store, Upload), or drop the built ZIP in directly.
2. On the Providers page of idaria Admin, paste your Mistral API key. idaria stores it encrypted in the vault under `provider:mistral/api_key`.
3. Assign Mistral and a model to an agent, one of its helpers, or the fact check.

## Configuration

| Setup field | Required | Default | Notes |
| --- | :---: | --- | --- |
| `mistral_base_url` | no | `https://api.mistral.ai/v1` | Point at a Mistral-compatible gateway if you route through one. |

The key is set centrally on the Providers page, not per plugin, so the agent runtime reads it from the shared vault scope.

## Build from source

```bash
npm ci
npm run build   # tsc, emits dist/
npm test        # validates manifest.yaml against the kernel's invariants
```

`npm ci` is the whole setup: the types come from `@idaria/plugin-api` on npm, pinned exactly in `devDependencies`. That version is also the lower bound of `compat.core` in `manifest.yaml`; `npm run package` fails if they differ, so raise both together. `@idaria/plugin-api` and `@idaria/llm-provider` are provided by the idaria host at runtime (optional peer deps).

## License

[MIT](LICENSE), byte5 GmbH