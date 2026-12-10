# Divisão de custos

Split shared expenses and calculate each participant’s net balance in cents.

## Run locally

Install dependencies with `npm install`. Run `npm run check` for TypeScript and `npx expo start` to launch the Metro server. Open the app in a compatible Expo client.

Enter zero for a participant who paid nothing. Positive balances represent amounts owed to them. Local storage replaces the shared API. Records are stored locally on this device.

## Project structure

The native screen in src/ui consumes expenses rules from src/domain. The state hook accepts a storage contract and uses AsyncStorage through the infrastructure adapter.

## Verification

Run `node --test tests/*.mjs` on Node 24 and `npm run check`.
