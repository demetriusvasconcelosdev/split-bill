# Divisão de custos

Split shared expenses and calculate each participant’s net balance in cents.

## Run locally

Install dependencies with `npm install`. Run `npm run check` for TypeScript and `npx expo start` to launch the Metro server. Open the app in a compatible Expo client.

Enter zero for a participant who paid nothing. Positive balances represent amounts owed to them. Local storage replaces the shared API. Records are stored locally on this device.

## Project structure

The native screen in src/ui consumes expenses rules from src/domain. The state hook accepts a storage contract and uses AsyncStorage through the infrastructure adapter.

## Verification

Run `node --test tests/*.mjs` on Node 24 and `npm run check`.

<!-- fluxo -->
## Fluxo da aplicação

Registre R$ 90,00 para Ana e R$ 30,00 para Bruno. A divisão de R$ 120,00 em duas partes resulta em R$ 30,00 a receber para Ana e R$ 30,00 a pagar para Bruno.

_Capturas da interface com React Native Web. Recursos nativos do dispositivo não foram exercitados._

| Cadastro das despesas | Saldo de cada participante |
| --- | --- |
| <img src="docs/fluxo/1.png" width="310" alt="Cadastro das despesas"> | <img src="docs/fluxo/2.png" width="310" alt="Saldo de cada participante"> |
<!-- /fluxo -->
