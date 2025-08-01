# PAYLYNKDS Platform Backend

Backend for a PAYLYNKDS platform using Express.js, MongoDB, and Mono for real-time direct debit and transfer operations.

## 🔧 Folder Structure Overview

| Folder       | Description                                                                 |
|--------------|-----------------------------------------------------------------------------|
| config/      | Configuration files, including Mono keys and DB connection                  |
| controllers/ | Handles incoming requests and responses                                     |
| routes/      | Defines API routes, each corresponding to a controller                     |
| services/    | Business logic and Mono API interactions                                    |
| middleware/  | Authentication and webhook verification middlewares                         |
| models/      | Mongoose schemas for MongoDB collections                                    |
| utils/       | Utility functions (e.g., logging, Mono API wrappers)                        |
| docs/        | Internal documentation (e.g., API specs, Mono integration notes)            |

## 💡 Key Features

- **User Authentication**: Login/register via JWT
- **Bank Linking**: Users link their bank accounts via Mono
- **Direct Debit**: Initiates debit operations via Mono in real-time
- **Fund Transfer**: Transfers debited funds to another user’s account
- **Webhook Handling**:
  - `mon.account_linked`
  - `mono.debit.success`
  - `mono.debit.failed`

## 🔐 Webhook Security

Incoming Mono webhooks are verified using HMAC SHA-512 signature via `x-mono-signature`. Logic lives in `middleware/verifyWebhookSignature.js`.

## ✨ Contribution

For new devs:
- Start from `README.md` and `docs/mono.md`
- Environment variables are documented in `.env.example`
