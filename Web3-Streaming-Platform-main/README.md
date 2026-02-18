# StreamChain - Web3 Video Platform

StreamChain is a decentralized video streaming platform featuring blockchain-based superchats, a token launchpad, and secure MFA authentication.

## 🚀 Features

- **Video Streaming**: Upload and watch videos (stored on **Supabase Storage**).
- **Blockchain Integration**: 
  - **Superchats**: Send ETH directly to creators on the Sepolia testnet.
  - **Token Launchpad**: Create and buy creator tokens.
- **Security**: Multi-Factor Authentication (MFA) with QR code setup.
- **Analytics**: Creator dashboard with real-time charts.
- **UI**: Modern Dark/Orange theme built with TailwindCSS.

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 / React 18, TypeScript, TailwindCSS
- **Blockchain**: Ethers.js, MetaMask (Sepolia Testnet)
- **Backend Services**: Supabase (Auth/DB/Storage)

## 📋 Prerequisites

1.  **Node.js**: Version 18 or higher.
2.  **MetaMask**: Browser extension installed.
3.  **Sepolia ETH**: Required for testing transactions.
4.  **Supabase Project**: For video storage and database.

## 🏃‍♂️ Getting Started

### 1. Installation

```bash
# Clone the repository
git clone https://github.com/your-username/streamchain.git

# Enter directory
cd streamchain

# Install dependencies
npm install
```

### 2. Environment Setup

Create a `.env.local` file in the root directory:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_key
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🔐 Authentication Guide

1.  **Login**: Use any email/password combo for the demo.
2.  **MFA Setup**: 
    - You will be shown a **QR Code**.
    - Scan it with **Google Authenticator** or **Authy**.
    - For this demo environment, use the code `123456` to verify login.

## ☁️ Supabase Storage Setup

1. Go to your Supabase Project Dashboard.
2. Navigate to **Storage** and create a new bucket named `videos`.
3. Enable **Public Access** for the bucket.
4. Add a storage policy to allow uploads (INSERT) for authenticated/anon users.

---

**Note**: This project is a demonstration of Web3 capabilities integrated into a modern video platform.
