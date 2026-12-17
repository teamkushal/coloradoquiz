Thu Dec 17 03:10:02 AM EST 2026

# Coloradoquiz


This project is live at [https://coloradoquiz.web.app](https://coloradoquiz.web.app "colorado!") thanks to Firebase.

CI Status: 

[![Deploy to Firebase Hosting on merge](https://github.com/teamkushal/coloradoquiz/actions/workflows/firebase-hosting-merge.yml/badge.svg)](https://github.com/teamkushal/coloradoquiz/actions/workflows/firebase-hosting-merge.yml)

```bash
System Memory
               total        used        free      shared  buff/cache   available
Mem:           3.7Gi       902Mi       1.0Gi        80Mi       2.2Gi       2.8Gi
Swap:          975Mi       345Mi       630Mi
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
    

Angular CLI       : 22.3.2
Angular           : 22.3.3
Node.js           : 26.15.0
Package Manager   : yarn 1.22.22
Operating System  : linux x64

┌───────────────────────────┬───────────────────┬───────────────────┐
│ Package                   │ Installed Version │ Requested Version │
├───────────────────────────┼───────────────────┼───────────────────┤
│ @angular/animations       │ 22.3.3            │ ^22.3.3           │
│ @angular/build            │ 22.3.2            │ ^22.3.2           │
│ @angular/cdk              │ 22.3.4            │ ^22.3.4           │
│ @angular/cli              │ 22.3.2            │ ^22.3.2           │
│ @angular/common           │ 22.3.3            │ ^22.3.3           │
│ @angular/compiler         │ 22.3.3            │ ^22.3.3           │
│ @angular/compiler-cli     │ 22.3.3            │ ^22.3.3           │
│ @angular/core             │ 22.3.3            │ ^22.3.3           │
│ @angular/forms            │ 22.3.3            │ ^22.3.3           │
│ @angular/material         │ 22.3.4            │ ^22.3.4           │
│ @angular/platform-browser │ 22.3.3            │ ^22.3.3           │
│ @angular/router           │ 22.3.3            │ ^22.3.3           │
│ @angular/service-worker   │ 22.3.3            │ ^22.3.3           │
│ rxjs                      │ 7.8.1             │ ~7.8.0            │
│ typescript                │ 6.0.3             │ ~6.0.2            │
│ vitest                    │ 4.1.9             │ ^4.0.8            │
└───────────────────────────┴───────────────────┴───────────────────┘
Done in 0.66s.
yarn install v1.22.22
[1/4] Resolving packages...
success Already up-to-date.
Done in 0.31s.
```
```bash
Browserslist: caniuse-lite is outdated. Please run:
  npx update-browserslist-db@latest
  Why you should do it regularly: https://github.com/browserslist/update-db#readme
Registry latest:         1.0.30001835
Installed version:       1.0.30001834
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
main-3VAIRDHR.js    | main                     | 339.04 kB |                91.52 kB
styles-AX2II72J.css | styles                   |   8.05 kB |                 1.31 kB

                    | Initial total            | 347.09 kB |                92.83 kB

Lazy chunk files    | Names                    |  Raw size | Estimated transfer size
chunk-Ca9ydSTq.js   | -                        | 108.70 kB |                21.79 kB
chunk-CgLNe_TS.js   | browser                  |  69.30 kB |                17.87 kB
chunk-BXBYjKp8.js   | quiz-component           |  56.39 kB |                13.87 kB
chunk-Dobdr12s.js   | -                        |  30.16 kB |                 7.70 kB
chunk-C8YEjBOl.js   | -                        |  24.26 kB |                 5.80 kB
chunk-CbhrSQMT.js   | key-industries-component |   3.76 kB |                 1.17 kB
chunk-CaWy2yMN.js   | news-component           |   3.33 kB |                 1.41 kB
chunk-CgD8u7nR.js   | home-component           |   1.41 kB |               684 bytes
chunk-BfVcByqJ.js   | loader-io-component      | 305 bytes |               305 bytes
chunk-C9c8luSb.js   | playground-component     | 245 bytes |               245 bytes

Application bundle generation complete. [5.275 seconds] - 2026-12-17T08:10:36.002Z

Output location: /home/kushal/src/angular/coloradoquiz/public

Done in 6.72s.
```
Thu Dec 17 03:10:46 AM EST 2026
yarn version v1.22.22
info Current version: 2.0.2864
info New version: 2.0.2865
Done in 0.08s.
