# DSH Model Pill

![DSH 0.2.3-alpha.3](https://img.shields.io/badge/DSH-0.2.3--alpha.3-blue.svg)
[![MIT license](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

DSH Model Pill displays the selected provider and model below the DeepSeek Harness chat composer. Each open conversation follows its own model selector.

## Features

- Displays exact provider and model IDs, including custom routes and automatic selections.
- Uses the host theme and text sizing. Long identifiers can wrap on narrow screens.
- Provides localized labels and plugin descriptions in English, German, Spanish, French, Japanese, Portuguese, Russian and Chinese.

## Install

Requires DSH **0.2.3-alpha.3** with the Web composer and model-selection plugin enabled.

1. Extract the release archive to a permanent directory, or use the project checkout directly. Both include the built browser module.
2. Open **Plugins → Add plugin** in DSH and select the directory containing the package manifest. For an extracted npm archive this is the inner `package` directory.
3. Open a chat with the composer dock visible.

## Usage and limitations

A selection of provider `example` and model `auto` appears as **example / auto**. Change models through the usual DSH selector. The pill follows the committed selection and stays hidden while the directory is loading, in error, or has no selection.

The label describes the selected route. DSH 0.2.3-alpha.3 exposes no common public dock field for the model that actually served a response. The plugin makes no network requests and reads no credentials, response headers or adapter replay data.

## Development

From the repository root with Node.js and npm:

```sh
npm run build
npm test
npm pack
```

The build generates `client.js` from the client template and the eight locale files. Each locale's plugin title also supplies its tooltip label. Commit the generated client alongside source changes so a checkout can be installed directly. Development requires only Node built-ins.

## Project information

This independent DSH plugin registers a session-scoped entry in `conversation.composer.dock`. It reads the public model directory store and uses the host React instance, locale service and slot lifecycle. Changes are recorded in the [changelog](CHANGELOG.md). Distributed under the [MIT license](LICENSE).
