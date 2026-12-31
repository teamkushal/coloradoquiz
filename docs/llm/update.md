Thu Dec 31 11:10:01 AM EST 2026

# Coloradoquiz


This project is live at [https://coloradoquiz.web.app](https://coloradoquiz.web.app "colorado!") thanks to Firebase.

CI Status: 

[![Deploy to Firebase Hosting on merge](https://github.com/teamkushal/coloradoquiz/actions/workflows/firebase-hosting-merge.yml/badge.svg)](https://github.com/teamkushal/coloradoquiz/actions/workflows/firebase-hosting-merge.yml)

```bash
System Memory
               total        used        free      shared  buff/cache   available
Mem:           3.7Gi       1.1Gi       1.0Gi        88Mi       2.0Gi       2.6Gi
Swap:          975Mi        62Mi       913Mi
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
Angular           : 22.3.4
Node.js           : 26.15.1
Package Manager   : yarn 1.22.22
Operating System  : linux x64

┌───────────────────────────┬───────────────────┬───────────────────┐
│ Package                   │ Installed Version │ Requested Version │
├───────────────────────────┼───────────────────┼───────────────────┤
│ @angular/build            │ 22.3.2            │ ^22.3.2           │
│ @angular/cdk              │ 22.3.6            │ ^22.3.6           │
│ @angular/cli              │ 22.3.2            │ ^22.3.2           │
│ @angular/common           │ 22.3.4            │ ^22.3.4           │
│ @angular/compiler         │ 22.3.4            │ ^22.3.4           │
│ @angular/compiler-cli     │ 22.3.4            │ ^22.3.4           │
│ @angular/core             │ 22.3.4            │ ^22.3.4           │
│ @angular/forms            │ 22.3.4            │ ^22.3.4           │
│ @angular/material         │ 22.3.6            │ ^22.3.6           │
│ @angular/platform-browser │ 22.3.4            │ ^22.3.4           │
│ @angular/router           │ 22.3.4            │ ^22.3.4           │
│ @angular/service-worker   │ 22.3.4            │ ^22.3.4           │
│ rxjs                      │ 7.8.1             │ ~7.8.2            │
│ typescript                │ 6.0.3             │ ~6.0.3            │
│ vitest                    │ 4.1.9             │ ^5.1.2            │
└───────────────────────────┴───────────────────┴───────────────────┘
Done in 0.80s.
yarn install v1.22.22
[1/4] Resolving packages...
[2/4] Fetching packages...
[3/4] Linking dependencies...
warning "@angular/build > @oxc-parser/binding-wasm32-wasi > @napi-rs/wasm-runtime@1.2.7" has incorrect peer dependency "@emnapi/core@^1.7.1 || 2.0.0-beta.2 || 2.0.0-beta.3".
warning "@angular/build > @oxc-parser/binding-wasm32-wasi > @napi-rs/wasm-runtime@1.2.7" has incorrect peer dependency "@emnapi/runtime@^1.7.1 || 2.0.0-beta.2 || 2.0.0-beta.3".
warning " > vitest@5.1.2" has unmet peer dependency "vite@^6.4.0 || ^7.0.0 || ^8.0.0".
warning Workspaces can only be enabled in private projects.
warning Workspaces can only be enabled in private projects.
warning Workspaces can only be enabled in private projects.
warning Workspaces can only be enabled in private projects.
warning Workspaces can only be enabled in private projects.
warning Workspaces can only be enabled in private projects.
warning Workspaces can only be enabled in private projects.
warning Workspaces can only be enabled in private projects.
warning Workspaces can only be enabled in private projects.
warning Workspaces can only be enabled in private projects.
warning Workspaces can only be enabled in private projects.
warning Workspaces can only be enabled in private projects.
warning Workspaces can only be enabled in private projects.
[4/4] Building fresh packages...
Done in 13.75s.
```
```bash
Registry latest:         1.0.30001835
Installed version:       1.0.30001835
caniuse-lite is up to date
caniuse-lite has been successfully updated

No target browser changes
```
```bash
yarn run v1.22.22
$ ng build --configuration production
❯ Building...
✔ Building...
Initial chunk files | Names                    |  Raw size | Estimated transfer size
main-BHNMPDGQ.js    | main                     | 344.08 kB |                93.07 kB
styles-BMXUVI5C.css | styles                   |  11.91 kB |                 2.13 kB

                    | Initial total            | 355.99 kB |                95.20 kB

Lazy chunk files    | Names                    |  Raw size | Estimated transfer size
chunk-FztIQn-B.js   | -                        | 138.48 kB |                27.79 kB
chunk-DY-F5d-9.js   | quiz-component           |  56.63 kB |                13.98 kB
chunk-Cx0_6Ug7.js   | -                        |  23.36 kB |                 5.43 kB
chunk-DgOdvSiq.js   | -                        |  17.90 kB |                 6.06 kB
chunk-BHXRzt7d.js   | monitoring               |  16.91 kB |                 5.92 kB
chunk-Cd-wWEGh.js   | agent-session            |  10.19 kB |                 3.60 kB
chunk-CmFq7JFP.js   | index                    |   7.05 kB |                 2.06 kB
chunk-BQVkGN2X.js   | index                    |   6.51 kB |                 2.59 kB
chunk-qepMM7I5.js   | -                        |   5.94 kB |                 2.11 kB
chunk-BsurH9Tv.js   | -                        |   5.61 kB |                 2.33 kB
chunk-C11NahPV.js   | -                        |   4.67 kB |                 2.09 kB
chunk-Dh07PDbb.js   | index                    |   4.46 kB |                 1.70 kB
chunk-yRhTkNxN.js   | key-industries-component |   3.76 kB |                 1.17 kB
chunk-CDFiEyWP.js   | -                        |   3.72 kB |                 1.58 kB
chunk-C5U_nFvE.js   | news-component           |   3.54 kB |                 1.51 kB
...and 17 more lazy chunks files. Use "--verbose" to show all the files.

Application bundle generation complete. [5.755 seconds] - 2026-12-31T16:11:03.867Z

Output location: /home/kushal/src/angular/coloradoquiz/public

Done in 7.15s.
```
build: ok, unit tests: ok
Thu Dec 31 11:11:14 AM EST 2026
yarn version v1.22.22
info Current version: 2.0.3208
info New version: 2.0.3209
Done in 0.08s.
