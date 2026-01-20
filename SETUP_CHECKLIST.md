# Setup Checklist - Quick Reference

Use this checklist to ensure you complete all setup steps correctly.

## Pre-Setup

- [ ] Node.js v18+ installed (`node --version`)
- [ ] npm installed (`npm --version`)
- [ ] MetaMask extension installed
- [ ] Git installed (for deployment)
- [ ] Alchemy/Infura account created (for RPC)

## Step 1: Install Dependencies

- [ ] Run `npm install` in root directory
- [ ] Verify installation completed successfully
- [ ] (Optional) Run `npm install` in `Solidity-Voting-System` directory

## Step 2: Environment Setup

- [ ] Created `.env.local` file in root directory
- [ ] Got Polygon RPC URL from Alchemy/Infura
- [ ] Added `POLYGON_RPC_URL` to `.env.local`
- [ ] Added `NEXT_PUBLIC_RPC_URL` to `.env.local`
- [ ] Added `NEXT_PUBLIC_NETWORK_ID=80001` (or 137 for mainnet)
- [ ] Added `NEXT_PUBLIC_CHAIN_NAME=Polygon Mumbai`
- [ ] Added admin `PRIVATE_KEY` (without 0x prefix)
- [ ] Added `POLYGONSCAN_API_KEY` (optional)

## Step 3: Deploy Contract

- [ ] Have testnet MATIC in deployment wallet
- [ ] Configured `hardhat.config.js` or `.env` in `Solidity-Voting-System`
- [ ] Ran `npm run deploy:polygon-mumbai`
- [ ] Copied deployed contract address
- [ ] Added `NEXT_PUBLIC_CONTRACT_ADDRESS` to `.env.local`
- [ ] (Optional) Verified contract on Polygonscan

## Step 4: MetaMask Setup

- [ ] Added Polygon Mumbai network to MetaMask
- [ ] Have testnet MATIC in MetaMask wallet
- [ ] Verified network settings:
  - Chain ID: 80001
  - RPC: https://rpc-mumbai.maticvigil.com
  - Currency: MATIC

## Step 5: Run Application

- [ ] Started dev server: `npm run dev`
- [ ] Opened http://localhost:3000 in browser
- [ ] No errors in terminal
- [ ] Application loads successfully

## Step 6: Test Functionality

### Wallet Connection
- [ ] Clicked "Connect Wallet"
- [ ] Approved MetaMask connection
- [ ] Wallet address displayed
- [ ] Network switched to Polygon Mumbai (if prompted)

### Admin Functions (if admin)
- [ ] Navigated to `/admin`
- [ ] Admin dashboard loads
- [ ] Registered a test voter successfully
- [ ] Added a test candidate successfully
- [ ] Transactions confirmed on Polygonscan

### Voting
- [ ] Navigated to home page
- [ ] See candidate cards (if candidates exist)
- [ ] Cast a vote successfully
- [ ] Transaction confirmed
- [ ] Vote count updated

### Results
- [ ] Navigated to `/results`
- [ ] See all candidates with vote counts
- [ ] Winner highlighted correctly
- [ ] Progress bars showing percentages
- [ ] Refresh button works

## Step 7: Deployment (Optional)

- [ ] Code committed to Git
- [ ] Repository pushed to GitHub
- [ ] Vercel account created
- [ ] Project imported in Vercel
- [ ] All environment variables added in Vercel
- [ ] Deployment successful
- [ ] Live URL working
- [ ] Tested all functionality on live site

## Verification Checklist

- [ ] No console errors in browser
- [ ] No errors in terminal
- [ ] All API routes responding
- [ ] Contract interactions working
- [ ] Transactions confirming on blockchain
- [ ] UI responsive and styled correctly
- [ ] All navigation links working

## Common Issues Check

- [ ] `.env.local` file exists and has all variables
- [ ] Contract address is correct (42 characters, starts with 0x)
- [ ] RPC URLs are valid and accessible
- [ ] Private key doesn't have 0x prefix
- [ ] Network ID matches deployed network
- [ ] MetaMask is connected and on correct network
- [ ] Wallet has enough MATIC for gas

---

## Quick Commands

```bash
# Install
npm install

# Run dev server
npm run dev

# Build
npm run build

# Deploy contract
cd Solidity-Voting-System
npm run deploy:polygon-mumbai
```

---

**Status:** ⬜ Not Started | 🟡 In Progress | ✅ Complete

Mark each item as you complete it!
