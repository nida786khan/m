# ArcPay Agent

This is a Next.js application for ArcPay Agent, an AI-powered payments app where users can use natural language to execute payments on the Arc testnet. This project was scaffolded for the "AI Agents on Arc with USDC" hackathon.

## Overview

ArcPay Agent features a chat-style interface where a user can type or speak commands like "Send 10 USDC to Ali". The system parses this intent using a GenAI model and prepares a transaction. The frontend is built with Next.js and shadcn/ui, and it's ready to be connected to a backend for payment execution.

### Features

- **Firebase Authentication**: Secure sign-in with Google or Email/Password.
- **AI Intent Parsing**: Uses Genkit to parse natural language commands into structured payment data.
- **Chat UI**: A modern, responsive chat interface for interacting with the payment AI.
- **Dashboard**: Displays wallet balance and a real-time transaction history.
- **Transaction Summarization**: AI-powered summaries of your transaction history.

## Getting Started

### 1. Prerequisites

- Node.js (v18 or later)
- npm, yarn, or pnpm
- A Firebase project

### 2. Installation

Clone the repository and install the dependencies:

```bash
git clone <repository_url>
cd ArcPay-Agent
npm install
```

### 3. Environment Variables

Create a `.env.local` file in the root of your project by copying the example file:

```bash
cp .env.example .env.local
```

Now, fill in the `.env.local` file with your Firebase project configuration. You can find these keys in your Firebase project settings:

```
# Firebase Config (replace with your actual configuration)
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_firebase_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_firebase_app_id

# Genkit/AI Config
# Make sure your GenAI provider (e.g., Google AI Studio) is configured
GEMINI_API_KEY=your_gemini_api_key
```

**Note:** For Firebase Authentication, make sure to enable "Google" and "Email/Password" as sign-in providers in the Firebase console.

### 4. Running the Development Server

Start the Next.js development server:

```bash
npm run dev
```

The application will be available at [http://localhost:9002](http://localhost:9002).

## Deployment

### Frontend (Next.js) to Vercel

1.  Push your code to a Git repository (e.g., GitHub, GitLab).
2.  Go to [Vercel](https://vercel.com) and sign up or log in.
3.  Click "Add New..." > "Project".
4.  Import your Git repository.
5.  Vercel will automatically detect that it's a Next.js project.
6.  Configure the Environment Variables:
    -   Go to your project's "Settings" > "Environment Variables".
    -   Add all the `NEXT_PUBLIC_` variables from your `.env.local` file.
7.  Click "Deploy". Your site will be live shortly.

### Backend (FastAPI) to Firebase Cloud Run

The user request mentioned a FastAPI backend. While this scaffold focuses on the Next.js frontend, here are the general steps to deploy a Python backend to Cloud Run:

1.  **Containerize your FastAPI app**: Create a `Dockerfile` for your Python application.
2.  **Enable Artifact Registry and Cloud Run APIs** in your Google Cloud project.
3.  **Build and push the container image**:
    ```bash
    gcloud builds submit --tag gcr.io/YOUR_PROJECT_ID/payease-backend
    ```
4.  **Deploy to Cloud Run**:
    ```bash
    gcloud run deploy payease-backend-service \
      --image gcr.io/YOUR_PROJECT_ID/payease-backend \
      --platform managed \
      --region YOUR_REGION \
      --allow-unauthenticated
    ```
5.  **Manage Secrets**: For `ARC_API_KEY`, `CIRCLE_API_KEY`, etc., it is highly recommended to use Google Secret Manager.
    -   Create secrets in Secret Manager.
    -   Grant your Cloud Run service account access to these secrets.
    -   In your Cloud Run service settings, mount the secrets as environment variables. This is more secure than setting them directly.
