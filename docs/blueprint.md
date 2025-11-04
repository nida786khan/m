# **App Name**: PayEase AI

## Core Features:

- Firebase Authentication: Secure user authentication using Firebase Auth (Google + Email login).
- USDC Wallet Balance: Display unified USDC wallet balance using the Arc Gateway API.
- USDC Payment: Send USDC using the Circle Developer Wallets API, supporting cross-chain transfers via CCTP.
- AI Intent Parser: Parse natural language payment commands using OpenAI or Gemini and return a structured intent tool: {action, amount, currency, receiver, chain, memo}.
- Execute Payment: Securely execute payment using Circle/Arc based on parsed intent (backend).
- Transaction Logging: Log all transactions and enable real-time listeners using Firestore.
- Health Check Endpoint: Provide a /health endpoint that returns connection status for ARC_TESTNET_RPC_URL and the Circle API.

## Style Guidelines:

- Primary color: Calm blue (#5DADE2) to inspire trust and security in financial transactions.
- Background color: Light gray (#F5F5F5) for a clean and professional look.
- Accent color: Teal (#008080) to highlight important actions and information.
- Body and headline font: 'Inter' sans-serif for clear, modern UI; one font will be sufficient for MVP
- Note: currently only Google Fonts are supported.
- Use minimalist, professional icons to represent payment actions, security, and wallet functions.
- Implement a clean, chat-style UI layout for natural language input and transaction display.
- Use subtle animations to provide feedback on user interactions and transaction status changes.