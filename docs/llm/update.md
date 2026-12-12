Sat Dec 12 04:10:01 AM EST 2026

# Coloradoquiz


This project is live at [https://coloradoquiz.web.app](https://coloradoquiz.web.app "colorado!") thanks to Firebase.

CI Status: 

[![Deploy to Firebase Hosting on merge](https://github.com/teamkushal/coloradoquiz/actions/workflows/firebase-hosting-merge.yml/badge.svg)](https://github.com/teamkushal/coloradoquiz/actions/workflows/firebase-hosting-merge.yml)

```bash
System Memory
               total        used        free      shared  buff/cache   available
Mem:           3.7Gi       1.2Gi       115Mi        51Mi       2.8Gi       2.6Gi
Swap:          975Mi       535Mi       440Mi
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
    

Angular CLI       : 22.3.1
Angular           : 22.3.3
Node.js           : 26.15.0
Package Manager   : yarn 1.22.22
Operating System  : linux x64

┌───────────────────────────┬───────────────────┬───────────────────┐
│ Package                   │ Installed Version │ Requested Version │
├───────────────────────────┼───────────────────┼───────────────────┤
│ @angular/animations       │ 22.3.3            │ ^22.3.3           │
│ @angular/build            │ 22.3.1            │ ^22.3.1           │
│ @angular/cdk              │ 22.3.3            │ ^22.3.3           │
│ @angular/cli              │ 22.3.1            │ ^22.3.1           │
│ @angular/common           │ 22.3.3            │ ^22.3.3           │
│ @angular/compiler         │ 22.3.3            │ ^22.3.3           │
│ @angular/compiler-cli     │ 22.3.3            │ ^22.3.3           │
│ @angular/core             │ 22.3.3            │ ^22.3.3           │
│ @angular/forms            │ 22.3.3            │ ^22.3.3           │
│ @angular/material         │ 22.3.3            │ ^22.3.3           │
│ @angular/platform-browser │ 22.3.3            │ ^22.3.3           │
│ @angular/router           │ 22.3.3            │ ^22.3.3           │
│ @angular/service-worker   │ 22.3.3            │ ^22.3.3           │
│ rxjs                      │ 7.8.1             │ ~7.8.0            │
│ typescript                │ 6.0.3             │ ~6.0.2            │
│ vitest                    │ 4.1.9             │ ^4.0.8            │
└───────────────────────────┴───────────────────┴───────────────────┘
Done in 2.77s.
yarn install v1.22.22
[1/4] Resolving packages...
success Already up-to-date.
Done in 0.35s.
```
```bash
Browserslist: caniuse-lite is outdated. Please run:
  npx update-browserslist-db@latest
  Why you should do it regularly: https://github.com/browserslist/update-db#readme
Registry latest:         1.0.30001833
Installed version:       1.0.30001832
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
main-WHME625J.js    | main                     | 339.04 kB |                91.53 kB
styles-AX2II72J.css | styles                   |   8.05 kB |                 1.31 kB

                    | Initial total            | 347.09 kB |                92.85 kB

Lazy chunk files    | Names                    |  Raw size | Estimated transfer size
chunk-vHZno131.js   | -                        | 108.70 kB |                21.79 kB
chunk-14V8Hmyp.js   | browser                  |  69.30 kB |                17.89 kB
chunk-CMsj3-V7.js   | quiz-component           |  56.36 kB |                13.84 kB
chunk-DqaItOvC.js   | -                        |  30.16 kB |                 7.67 kB
chunk-dfm6K2Ww.js   | -                        |  24.26 kB |                 5.80 kB
chunk-tLnUsOuG.js   | key-industries-component |   3.76 kB |                 1.18 kB
chunk-ozp0rLNI.js   | news-component           |   3.33 kB |                 1.41 kB
chunk-D-M9ylXM.js   | home-component           |   1.41 kB |               677 bytes
chunk-Ie_9xe3b.js   | loader-io-component      | 305 bytes |               305 bytes
chunk-BsHSHCou.js   | playground-component     | 245 bytes |               245 bytes

Application bundle generation complete. [9.028 seconds] - 2026-12-12T09:10:53.144Z

Output location: /home/kushal/src/angular/coloradoquiz/public

Done in 12.06s.
```
Sat Dec 12 04:11:11 AM EST 2026
yarn version v1.22.22
info Current version: 2.0.2745
info New version: 2.0.2746
Done in 0.11s.
