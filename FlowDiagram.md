
PAYLYNKDS-platform-backend/

├── app.js
├── server.js
├── .env
├── .gitignore
├── README.md

├── config/
│   ├── db.js                    # MongoDB connection
│   └── monoConfig.js           # Mono API config

├── controllers/
│   ├── authController.js
│   ├── bankController.js
│   ├── transactionController.js
│   └── webhookController.js    # Handles Mono webhook events

├── routes/
│   ├── authRoutes.js
│   ├── bankRoutes.js
│   ├── transactionRoutes.js
│   └── webhookRoutes.js

├── services/
│   ├── authService.js
│   ├── bankService.js
│   ├── transactionService.js
│   └── webhookService.js       # Extracted logic from webhook controller

├── middleware/
│   ├── authMiddleware.js       # Protects private routes
│   └── verifyWebhookSignature.js # Validates x-mono-signature

├── models/
│   ├── User.js
│   ├── BankAccount.js
│   └── Transaction.js

├── business/
│   ├── use-cases/
│   │   ├── linkBankAccount.js
│   │   ├── debitUserAccount.js
│   │   ├── transferFunds.js
│   │   └── handleWebhookEvents.js
│   ├── rules/
│   │   ├── debitValidation.js
│   │   └── transferLimits.js
│   └── events/
│       ├── onAccountLinked.js
│       ├── onDebitSuccess.js
│       └── onDebitFailed.js

├── utils/
│   ├── monoApi.js              # Axios wrapper for Mono API calls
│   └── logger.js               # Winston or console wrapper

├── docs/
│   ├── mono.md
│   └── api-spec.md
