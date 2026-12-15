# Volunteam App

Volunteam is an Expo/React Native volunteer-events app. It provides email/password login, caches user session information on the device, and shows event locations on a Google Maps view.

## Features

- Email and password authentication
- Cached login session and JWT expiration check
- Login form validation
- Google Maps event markers
- Custom map styling
- Logout from the event map
- Reusable buttons and spacing components

## Project Structure

```text
App.tsx                         App entry point, font loading, status bar, and providers
app.config.ts                   Expo app metadata and environment configuration
db.json                         Mock events and users for json-server
src/
  components/
    BigButton.tsx               Reusable themed button with optional Feather icon
    Spacer.tsx                  Reusable vertical or horizontal layout spacing
  constants/
    MapSettings.ts              Default map region and edge padding
  context/
    AuthenticationContext.ts    Shared authenticated-user state
  pages/
    Login.tsx                   Login form, validation, cache restore, and authentication
    EventsMap.tsx               Map screen with event markers, footer, and logout button
  routes/
    AppStack.tsx                Stack navigation and authentication provider
  services/
    api.ts                      Axios login API client
    caching.ts                 AsyncStorage network-first/cache helpers
    imageApi.ts                ImgBB Base64 image upload client
  types/
    User.ts                     Authenticated user data shape
  utils/
    index.ts                    Date, email, token, file-size, and environment helpers
  images/                        App logo and map marker assets
  @types/
    png.d.ts                    PNG module declarations
map-style.json                  Custom Google Maps appearance
```

## Prerequisites

- Node.js and npm
- Expo CLI access through `npx expo`
- Android Studio/emulator, iOS Simulator/macOS, or Expo Go
- A local or hosted json-server API
- Google Maps support for the target platform

## Installation

From the project folder:

```bash
npm install
```

## Run the Mock API

The app reads login data from `db.json` and uses `json-server-auth`.

1. Find your computer's LAN IP address.
2. Update `baseURL` in `src/services/api.ts`:

```text
http://YOUR_IP_ADDRESS:3333
```

3. Start the API:

```bash
npx json-server --watch db.json --port 3333 --host YOUR_IP_ADDRESS -m ./node_modules/json-server-auth
```

The login endpoint is `POST /login`.

For a hosted mock API, `baseURL` can instead be your json-server deployment URL, for example:

```text
https://your-username.github.io/your-repo
```

Ensure `db.json` is available at the hosting service's repository root.

## Run the App

Start Expo:

```bash
npx expo start
```

Then open the app in Expo Go or an Android/iOS simulator. The exact Expo command for a target can also be used:

```bash
npx expo start --android
npx expo start --ios
npx expo start --web
```

## Optional Image Upload API

The project includes an ImgBB upload helper. To enable it:

1. Create an ImgBB API key.
2. Set `IMGBB_API_KEY` before starting Expo:

```bash
set IMGBB_API_KEY=YOUR_API_KEY
npx expo start
```

PowerShell:

```powershell
$env:IMGBB_API_KEY="YOUR_API_KEY"
npx expo start
```

The key is exposed through Expo config in `app.config.ts` as `extra.IMGBB_API_KEY`.

## Component Notes

### App

The root component loads Nunito font weights and only renders the app after fonts are available. It adds the system status bar and action-sheet provider.

### Login

The login screen validates email and password input, caches authentication data, restores cached sessions, checks JWT expiration, and navigates to the event map.

### EventsMap

The event map screen displays fixed event coordinates as markers, fits the map around the markers, provides create-event and logout buttons, and logs the user out by clearing cached session values.

### BigButton

The reusable button renders a label and an optional Feather icon. Its background color is supplied by the parent, with reduced opacity used for disabled state.

### Spacer

The reusable layout component adds vertical or horizontal space with a configurable pixel size.
