# ParentSpace

ParentSpace is an Expo React Native app for helping parents quickly judge whether nearby parent-and-child parking spaces are likely to be available.

Current stack:

- Expo SDK 55
- Expo Router for file-based navigation
- TypeScript
- A simple `Hello World` home screen

## Node version

```bash
20.19.6
```

## Install

```bash
npm install
```

## Run

```bash
npm run start
```

Use `npm run ios`, `npm run android`, or `npm run web` to open a platform directly in Expo Go.

## Run in a local simulator

First make sure this shell is using the pinned Node version:

```bash
nvm use
```

Then use one of these:

```bash
npm run ios:sim
```

```bash
npm run android:sim
```

Notes:

- `ios:sim` builds and launches the app in the iOS Simulator via Xcode.
- `android:sim` builds and launches the app in your local Android emulator.
- If native folders do not exist yet, Expo will generate them automatically the first time through prebuild.
- If you only want Expo Go instead of a local native simulator build, `npm run ios` and `npm run android` still work.
