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

Registre R$ 90,00 para Ana e R$ 30,00 para Bruno. Cada um deve arcar com R$ 60,00. Ana tem R$ 30,00 a receber e Bruno tem R$ 30,00 a pagar.

_Interface executada localmente com React Native Web. A captura não inclui recursos nativos, como notificações e alertas do sistema._

| Cadastro | Primeiro pagamento | Saldos individuais |
| --- | --- | --- |
| <img src="docs/fluxo/1.png" width="310" alt="Cadastro"> | <img src="docs/fluxo/2.png" width="310" alt="Primeiro pagamento"> | <img src="docs/fluxo/3.png" width="310" alt="Saldos individuais"> |
<!-- /fluxo -->
