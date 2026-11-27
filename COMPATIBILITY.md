# GPUI Ecosystem Compatibility Matrix

> Generated deterministically from `projects.json` by `bun run matrix` (`scripts/compat-matrix.ts`).
> Machine-readable JSON: [`compat-matrix.json`](./compat-matrix.json).

## Summary

- **Total catalog entries:** 208
- **Categories:** Apps (165), Libraries (33), Tooling (8), Resources (2)
- **`gpui_web` / WGPU readiness:** web-native (12), wgpu-portable (15), headless-portable (23), desktop-bound (156), non-code (2)
- **Ecosystem tiers:** aphrody-labs (3), zed-official (2), community (203)

## Capability Signals

| Signal | Projects |
| --- | ---: |
| `wgpu` | 7 |
| `wasm-web` | 12 |
| `mcp-agent` | 47 |
| `components` | 27 |
| `terminal` | 29 |
| `editor-ide` | 45 |
| `database` | 14 |
| `media-creative` | 34 |
| `mobile` | 9 |
| `headless` | 39 |

## Aphrody Labs & Web/WGPU Spotlight

| Project | Category | Tier | `gpui_web` Readiness | Signals |
| --- | --- | --- | --- | --- |
| [Aphrody](https://github.com/aphrody-labs/aphrody) | Apps / Developer Tools | `aphrody-labs` | `web-native` | `wgpu`, `wasm-web`, `mcp-agent`, `terminal`, `editor-ide` |
| [OpenMango](https://github.com/ggagosh/openmango) | Apps / Developer Tools | `community` | `wgpu-portable` | `wgpu`, `editor-ide` |
| [Sikemux](https://github.com/nodelike/sikemux) | Apps / Developer Tools | `community` | `web-native` | `wasm-web`, `mcp-agent`, `editor-ide` |
| [Filetree](https://github.com/Graham-04/filetree.app) | Apps / Productivity | `community` | `web-native` | `wasm-web` |
| [Oxide](https://github.com/niklabh/oxide) | Apps / Productivity | `community` | `web-native` | `wasm-web` |
| [Panoply](https://github.com/anzal1/panoply) | Apps / Productivity | `community` | `web-native` | `wasm-web`, `media-creative` |
| [Spool](https://github.com/wes/spool) | Apps / Productivity | `community` | `web-native` | `wasm-web` |
| [nie](https://github.com/aphrody-labs/nie) | Apps / Media | `aphrody-labs` | `web-native` | `wgpu`, `wasm-web`, `media-creative` |
| [clp](https://github.com/lostf1sh/clp) | Apps / System Utilities | `community` | `wgpu-portable` | `wgpu`, `media-creative` |
| [aphrody-craft-gpui](https://github.com/aphrody-labs/aphrody-kit) | Libraries | `aphrody-labs` | `web-native` | `wgpu`, `wasm-web`, `headless` |
| [Ely GPUI Component](https://github.com/ELY-Open-Source/Ely-GPUI-Components) | Libraries | `community` | `web-native` | `wasm-web`, `components`, `headless` |
| [gpui-mobile](https://github.com/itsbalamurali/gpui-mobile) | Libraries | `community` | `wgpu-portable` | `wgpu`, `mobile` |
| [GPUIX](https://github.com/remorses/gpuix) | Libraries | `community` | `wgpu-portable` | `wgpu` |
| [Crepuscularity](https://github.com/tschk/crepuscularity) | Tooling | `community` | `web-native` | `wasm-web`, `terminal`, `mobile` |
| [GPUI Kit Canvas](https://github.com/JetSquirrel/gpui-kit-canvas) | Tooling | `community` | `web-native` | `wasm-web`, `media-creative` |
| [Rake](https://github.com/1bye/rake) | Tooling | `community` | `web-native` | `wasm-web`, `mcp-agent`, `headless` |

## Full Libraries & Tooling Matrix

| Project | Category | `gpui_web` Readiness | Signals |
| --- | --- | --- | --- |
| [adabraka-ui](https://github.com/Augani/adabraka-ui) | Libraries | `headless-portable` | — |
| [aphrody-craft-gpui](https://github.com/aphrody-labs/aphrody-kit) | Libraries | `web-native` | `wgpu`, `wasm-web`, `headless` |
| [Base GPUI](https://github.com/LukeTandjung/base-gpui) | Libraries | `wgpu-portable` | `components`, `headless` |
| [Bezel](https://github.com/crabtalk/bezel) | Libraries | `wgpu-portable` | `components`, `headless` |
| [declarative-gpui](https://github.com/DevPlus31/declarative-gpui) | Libraries | `headless-portable` | — |
| [Ely GPUI Component](https://github.com/ELY-Open-Source/Ely-GPUI-Components) | Libraries | `web-native` | `wasm-web`, `components`, `headless` |
| [ferrum-flow](https://github.com/tu6ge/ferrum-flow) | Libraries | `headless-portable` | `editor-ide` |
| [gpui-component](https://github.com/longbridge/gpui-component) | Libraries | `wgpu-portable` | `components` |
| [gpui-d3rs](https://github.com/pierreaubert/sotf/tree/master/gpui-d3rs) | Libraries | `wgpu-portable` | `headless` |
| [gpui-flow](https://github.com/pacifio/gpui-flow) | Libraries | `headless-portable` | `editor-ide` |
| [gpui-form](https://github.com/stayhydated/gpui-form) | Libraries | `wgpu-portable` | `components` |
| [gpui-hooks](https://github.com/leset0ng/gpui-hooks) | Libraries | `headless-portable` | — |
| [gpui-kit-grid](https://github.com/GigLaboCom/gpui-kit-grid) | Libraries | `headless-portable` | — |
| [gpui-maps](https://github.com/swatmobility/gpui-maps) | Libraries | `headless-portable` | `media-creative` |
| [gpui-mobile](https://github.com/itsbalamurali/gpui-mobile) | Libraries | `wgpu-portable` | `wgpu`, `mobile` |
| [gpui-nav](https://github.com/benodiwal/gpui-nav) | Libraries | `wgpu-portable` | `headless` |
| [gpui-ohos](https://github.com/ohos-rs/gpui-ohos) | Libraries | `headless-portable` | — |
| [gpui-pdf](https://github.com/packetThrower/zorite/tree/main/crates/gpui-pdf) | Libraries | `headless-portable` | `media-creative` |
| [gpui-px](https://github.com/pierreaubert/sotf/tree/master/gpui-px) | Libraries | `wgpu-portable` | `headless` |
| [gpui-router](https://github.com/justjavac/gpui-router) | Libraries | `headless-portable` | — |
| [gpui-storybook](https://github.com/stayhydated/gpui-storybook) | Libraries | `wgpu-portable` | `headless` |
| [gpui-symbols](https://github.com/AprilNEA/gpui-symbols) | Libraries | `wgpu-portable` | `components` |
| [gpui-tea](https://github.com/inkwadra/gpui-tea) | Libraries | `headless-portable` | — |
| [gpui-video-player](https://github.com/cijiugechu/gpui-video-player) | Libraries | `headless-portable` | `media-creative` |
| [gpui-whiteboard](https://github.com/packetThrower/zorite/tree/main/crates/gpui-whiteboard) | Libraries | `headless-portable` | `media-creative` |
| [gpuicn](https://github.com/karyalabs/gpuicn) | Libraries | `wgpu-portable` | `components`, `headless` |
| [GPUIX](https://github.com/remorses/gpuix) | Libraries | `wgpu-portable` | `wgpu` |
| [guise](https://github.com/wess/guise) | Libraries | `wgpu-portable` | `components`, `headless` |
| [HIG for GPUI](https://github.com/lavs9/hig-gpui) | Libraries | `headless-portable` | — |
| [plotters-gpui](https://github.com/JakkuSakura/plotters-gpui) | Libraries | `headless-portable` | — |
| [ratex-gpui](https://github.com/packetThrower/zorite/tree/main/crates/ratex-gpui) | Libraries | `headless-portable` | `editor-ide` |
| [rhythm-gpui](https://github.com/P233/rhythm-gpui) | Libraries | `headless-portable` | — |
| [Zopra](https://github.com/ppmpreetham/zopra) | Libraries | `headless-portable` | — |
| [create-gpui-app](https://github.com/zed-industries/create-gpui-app) | Tooling | `headless-portable` | — |
| [Crepuscularity](https://github.com/tschk/crepuscularity) | Tooling | `web-native` | `wasm-web`, `terminal`, `mobile` |
| [GPUI Kit Canvas](https://github.com/JetSquirrel/gpui-kit-canvas) | Tooling | `web-native` | `wasm-web`, `media-creative` |
| [gpui-agent](https://github.com/wsp-labs/gpui-agent) | Tooling | `headless-portable` | `mcp-agent`, `headless` |
| [gpui-devtools](https://github.com/joris-gallot/gpui-devtools) | Tooling | `headless-portable` | `components` |
| [gpui-scan](https://github.com/encryptedbusiness/gpui-scan) | Tooling | `headless-portable` | `components` |
| [Rake](https://github.com/1bye/rake) | Tooling | `web-native` | `wasm-web`, `mcp-agent`, `headless` |
| [React Native GPUI](https://github.com/nucleus-os/nucleus) | Tooling | `headless-portable` | — |
