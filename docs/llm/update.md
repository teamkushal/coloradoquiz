Mon Dec  7 12:10:02 PM EST 2026

# Coloradoquiz


This project is live at [https://coloradoquiz.web.app](https://coloradoquiz.web.app "colorado!") thanks to Firebase.

CI Status: 

[![Deploy to Firebase Hosting on merge](https://github.com/teamkushal/coloradoquiz/actions/workflows/firebase-hosting-merge.yml/badge.svg)](https://github.com/teamkushal/coloradoquiz/actions/workflows/firebase-hosting-merge.yml)

```bash
System Memory
               total        used        free      shared  buff/cache   available
Mem:           3.7Gi       1.5Gi       361Mi        26Mi       2.2Gi       2.2Gi
Swap:          975Mi       892Mi        83Mi
System Storage
1.5G	.
```
```bash
yarn run v1.22.22
$ ng version

     _                      _                 ____ _     ___
    / \   _ __   __ _ _   _| | __ _ _ __     / ___| |   |_ _|
   / △ \ | '_ \ / _` | | | | |/ _` | '__|   | |   | |    | |
  / ___ \| | | | (_| | |_| | | (_| | |      | |___| |___ | |
 /_/   \_\_| |_|\__, |\__,_|_|\__,_|_|       \____|_____|___|
                |___/
    

Angular CLI       : 22.3.0
Angular           : 22.3.2
Node.js           : 26.14.0
Package Manager   : yarn 1.22.22
Operating System  : linux x64

┌───────────────────────────┬───────────────────┬───────────────────┐
│ Package                   │ Installed Version │ Requested Version │
├───────────────────────────┼───────────────────┼───────────────────┤
│ @angular/animations       │ 22.3.2            │ ^22.3.2           │
│ @angular/build            │ 22.3.0            │ ^22.3.0           │
│ @angular/cdk              │ 22.3.2            │ ^22.3.2           │
│ @angular/cli              │ 22.3.0            │ ^22.3.0           │
│ @angular/common           │ 22.3.2            │ ^22.3.2           │
│ @angular/compiler         │ 22.3.2            │ ^22.3.2           │
│ @angular/compiler-cli     │ 22.3.2            │ ^22.3.2           │
│ @angular/core             │ 22.3.2            │ ^22.3.2           │
│ @angular/forms            │ 22.3.2            │ ^22.3.2           │
│ @angular/material         │ 22.3.2            │ ^22.3.2           │
│ @angular/platform-browser │ 22.3.2            │ ^22.3.2           │
│ @angular/router           │ 22.3.2            │ ^22.3.2           │
│ @angular/service-worker   │ 22.3.2            │ ^22.3.2           │
│ rxjs                      │ 7.8.1             │ ~7.8.0            │
│ typescript                │ 6.0.3             │ ~6.0.2            │
│ vitest                    │ 4.1.9             │ ^4.0.8            │
└───────────────────────────┴───────────────────┴───────────────────┘
Done in 1.12s.
yarn install v1.22.22
[1/4] Resolving packages...
success Already up-to-date.
Done in 0.37s.
```
```bash
Browserslist: caniuse-lite is outdated. Please run:
  npx update-browserslist-db@latest
  Why you should do it regularly: https://github.com/browserslist/update-db#readme
Registry latest:         1.0.30001832
Installed version:       1.0.30001830
Removing old caniuse-lite from lock file
Installing new caniuse-lite version
$ yarn add -W caniuse-lite baseline-browser-mapping
warning "@angular/build > @oxc-parser/binding-wasm32-wasi > @napi-rs/wasm-runtime@1.2.7" has incorrect peer dependency "@emnapi/core@^1.7.1 || 2.0.0-beta.2 || 2.0.0-beta.3".
warning "@angular/build > @oxc-parser/binding-wasm32-wasi > @napi-rs/wasm-runtime@1.2.7" has incorrect peer dependency "@emnapi/runtime@^1.7.1 || 2.0.0-beta.2 || 2.0.0-beta.3".
warning " > vitest@4.1.9" has unmet peer dependency "vite@^6.0.0 || ^7.0.0 || ^8.0.0".
Cleaning package.json dependencies from caniuse-lite
$ yarn remove -W caniuse-lite baseline-browser-mapping
warning "@angular/build > @oxc-parser/binding-wasm32-wasi > @napi-rs/wasm-runtime@1.2.7" has incorrect peer dependency "@emnapi/core@^1.7.1 || 2.0.0-beta.2 || 2.0.0-beta.3".
warning "@angular/build > @oxc-parser/binding-wasm32-wasi > @napi-rs/wasm-runtime@1.2.7" has incorrect peer dependency "@emnapi/runtime@^1.7.1 || 2.0.0-beta.2 || 2.0.0-beta.3".
warning " > vitest@4.1.9" has unmet peer dependency "vite@^6.0.0 || ^7.0.0 || ^8.0.0".
caniuse-lite has been successfully updated

No target browser changes
```
```bash
yarn run v1.22.22
$ ng build --configuration production
[baseline-browser-mapping] The data in this module is over two months old.  To ensure accurate Baseline data, please update: `npm i baseline-browser-mapping@latest -D`
❯ Building...
✔ Building...
Initial chunk files | Names                    |  Raw size | Estimated transfer size
main-IY5T5PDV.js    | main                     | 338.71 kB |                91.44 kB
styles-AX2II72J.css | styles                   |   8.05 kB |                 1.31 kB

                    | Initial total            | 346.76 kB |                92.75 kB

Lazy chunk files    | Names                    |  Raw size | Estimated transfer size
chunk-BiEL09F3.js   | -                        | 109.01 kB |                21.82 kB
chunk-DcWMtwqt.js   | browser                  |  69.30 kB |                17.89 kB
chunk-B_w1jVDL.js   | quiz-component           |  56.62 kB |                13.87 kB
chunk-BQfNpJ_q.js   | -                        |  30.15 kB |                 7.67 kB
chunk-D201qw3W.js   | -                        |  24.29 kB |                 5.83 kB
chunk-py2NZUhF.js   | key-industries-component |   3.76 kB |                 1.17 kB
chunk-BnY2dx-d.js   | news-component           |   3.33 kB |                 1.41 kB
chunk-2ZImoWNM.js   | home-component           |   1.41 kB |               682 bytes
chunk-DzwH5IU6.js   | loader-io-component      | 305 bytes |               305 bytes
chunk-CRt0GAUH.js   | playground-component     | 245 bytes |               245 bytes

Application bundle generation complete. [6.644 seconds] - 2026-12-07T17:10:40.358Z

Output location: /home/kushal/src/angular/coloradoquiz/public

Done in 8.44s.
```
Mon Dec  7 12:10:52 PM EST 2026
yarn version v1.22.22
info Current version: 2.0.2633
info New version: 2.0.2634
Done in 0.09s.
