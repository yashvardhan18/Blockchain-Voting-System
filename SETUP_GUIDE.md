# Complete Setup Guide - Blockchain Voting System

This guide will walk you through setting up and running the entire project from scratch.

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Step 1: Install Dependencies](#step-1-install-dependencies)
3. [Step 2: Set Up Environment Variables](#step-2-set-up-environment-variables)
4. [Step 3: Deploy Smart Contract](#step-3-deploy-smart-contract)
5. [Step 4: Configure Frontend](#step-4-configure-frontend)
6. [Step 5: Run the Application](#step-5-run-the-application)
7. [Step 6: Test the Application](#step-6-test-the-application)
8. [Step 7: Deploy to Vercel (Optional)](#step-7-deploy-to-vercel-optional)
9. [Troubleshooting](#troubleshooting)

---

## Prerequisites

Before starting, ensure you have:

- ✅ **Node.js** (v18.x or v20.x) - [Download here](https://nodejs.org/)
- ✅ **npm** (comes with Node.js)
- ✅ **MetaMask** browser extension - [Install here](https://metamask.io/)
- ✅ **Git** (for version control)
- ✅ **Polygon Testnet MATIC** (for Mumbai) - Get from [Polygon Faucet](https://faucet.polygon.technology/)
- ✅ **Alchemy/Infura account** (for RPC endpoint) - [Sign up here](https://www.alchemy.com/) (free tier available)

---

## Step 1: Install Dependencies

### 1.1 Install Root Dependencies (Next.js App)

Open your terminal in the project root directory and run:

```bash
npm install
```

This will install:
- Next.js 14
- React 18
- TypeScript
- ethers.js v6
- Tailwind CSS
- And all other dependencies

**Expected output:**
```
added 500+ packages, and audited 501 packages in 30s
```

### 1.2 Install Smart Contract Dependencies (Optional - if deploying contract)

If you need to deploy the smart contract, navigate to the Solidity project:

```bash
cd Solidity-Voting-System
npm install
cd ..
```

---

## Step 2: Set Up Environment Variables

### 2.1 Get Polygon RPC URL

**Option A: Using Alchemy (Recommended)**
1. Go to [Alchemy Dashboard](https://dashboard.alchemy.com/)
2. Create a new app
3. Select "Polygon" network
4. Select "Mumbai" (testnet) or "Polygon Mainnet"
5. Copy the HTTP URL (looks like: `https://polygon-mumbai.g.alchemy.com/v2/YOUR_API_KEY`)

**Option B: Using Public RPC (Free, but less reliable)**
- Mumbai: `https://rpc-mumbai.maticvigil.com`
- Mainnet: `https://polygon-rpc.com`

### 2.2 Create Environment File

In the **root directory**, create a file named `.env.local`:

```bash
# Windows (PowerShell)
New-Item .env.local

# Mac/Linux
touch .env.local
```

### 2.3 Add Environment Variables

Open `.env.local` and add the following (replace with your actual values):

```env
# ============================================
# CONTRACT CONFIGURATION
# ============================================
# Your deployed contract address (get this after Step 3)
NEXT_PUBLIC_CONTRACT_ADDRESS=0x0000000000000000000000000000000000000000

# ============================================
# POLYGON RPC CONFIGURATION
# ============================================
# Server-side RPC URL (for API routes)
POLYGON_RPC_URL=https://polygon-mumbai.g.alchemy.com/v2/YOUR_ALCHEMY_KEY

# Client-side RPC URL (for frontend)
NEXT_PUBLIC_RPC_URL=https://polygon-mumbai.g.alchemy.com/v2/YOUR_ALCHEMY_KEY

# ============================================
# NETWORK CONFIGURATION
# ============================================
# Network ID: 80001 for Mumbai Testnet, 137 for Polygon Mainnet
NEXT_PUBLIC_NETWORK_ID=80001
NEXT_PUBLIC_CHAIN_NAME=Polygon Mumbai

# ============================================
# ADMIN CONFIGURATION (Server-side only)
# ============================================
# Your admin wallet private key (without 0x prefix)
# This is used for admin operations like registering voters
# ⚠️ NEVER commit this to git or expose it publicly
PRIVATE_KEY=your_admin_private_key_without_0x_prefix

# ============================================
# POLYGONSCAN API KEY (Optional - for verification)
# ============================================
POLYGONSCAN_API_KEY=your_polygonscan_api_key
```

**Important Notes:**
- Replace `YOUR_ALCHEMY_KEY` with your actual Alchemy API key
- Replace `your_admin_private_key_without_0x_prefix` with your admin wallet's private key
- The contract address will be filled in after deploying the contract (Step 3)
- For production, use Polygon Mainnet (chain ID: 137)

---

## Step 3: Deploy Smart Contract

### 3.1 Prepare Deployment Wallet

1. **Create or use an existing MetaMask wallet**
2. **Get testnet MATIC**:
   - Go to [Polygon Faucet](https://faucet.polygon.technology/)
   - Enter your wallet address
   - Request testnet MATIC (you'll need some for gas fees)

### 3.2 Configure Hardhat for Polygon

Edit `Solidity-Voting-System/hardhat.config.js` and ensure it has:

```javascript
POLYGON_RPC_URL=your_rpc_url
PRIVATE_KEY=your_deployment_wallet_private_key
```

Or create a `.env` file in `Solidity-Voting-System/` directory:

```env
POLYGON_RPC_URL=https://polygon-mumbai.g.alchemy.com/v2/YOUR_KEY
PRIVATE_KEY=your_private_key_without_0x
POLYGONSCAN_API_KEY=your_api_key
```

### 3.3 Deploy the Contract

```bash
cd Solidity-Voting-System
npm run deploy:polygon-mumbai
```

**Expected output:**
```
Voting contract deployed to: 0x1234567890abcdef1234567890abcdef12345678
```

### 3.4 Copy Contract Address

Copy the deployed contract address and update your `.env.local` file:

```env
NEXT_PUBLIC_CONTRACT_ADDRESS=0x1234567890abcdef1234567890abcdef12345678
```

### 3.5 Verify Contract (Optional)

```bash
npm run verify:polygon-mumbai
```

---

## Step 4: Configure Frontend

### 4.1 Verify Environment Variables

Make sure your `.env.local` file in the root directory has:
- ✅ `NEXT_PUBLIC_CONTRACT_ADDRESS` (from Step 3)
- ✅ `POLYGON_RPC_URL` (your Alchemy/Infura URL)
- ✅ `NEXT_PUBLIC_RPC_URL` (same as above)
- ✅ `NEXT_PUBLIC_NETWORK_ID` (80001 for Mumbai)
- ✅ `PRIVATE_KEY` (admin wallet private key)

### 4.2 Add Polygon Network to MetaMask (If Not Already Added)

The app will prompt you, but you can also add manually:

1. Open MetaMask
2. Click network dropdown → "Add Network"
3. Enter:
   - **Network Name**: Polygon Mumbai
   - **RPC URL**: `https://rpc-mumbai.maticvigil.com`
   - **Chain ID**: `80001`
   - **Currency Symbol**: `MATIC`
   - **Block Explorer**: `https://mumbai.polygonscan.com`

---

## Step 5: Run the Application

### 5.1 Start Development Server

In the **root directory**, run:

```bash
npm run dev
```

**Expected output:**
```
  ▲ Next.js 14.0.4
  - Local:        http://localhost:3000
  - Ready in 2.5s
```

### 5.2 Open in Browser

Open your browser and navigate to:
```
http://localhost:3000
```

You should see the Voting System homepage!

---

## Step 6: Test the Application

### 6.1 Test Wallet Connection

1. Click **"Connect Wallet"** button
2. MetaMask popup should appear
3. Select your account and click "Connect"
4. Approve the connection
5. If prompted, switch to Polygon Mumbai network

**Expected result:** Your wallet address should appear in the top right

### 6.2 Test Admin Functions (If You're Admin)

1. Navigate to `/admin` or click "Admin" in navigation
2. You should see the admin dashboard (if your connected wallet is the admin)
3. **Register a Voter**:
   - Enter a wallet address
   - Click "Register Voter"
   - Confirm transaction in MetaMask
   - Wait for confirmation
4. **Add a Candidate**:
   - Enter candidate name
   - Click "Add Candidate"
   - Confirm transaction in MetaMask
   - Wait for confirmation

### 6.3 Test Voting

1. Go to home page (`/`)
2. If you're registered as a voter, you should see candidate cards
3. Click "Vote" on a candidate
4. Confirm transaction in MetaMask
5. Wait for confirmation
6. You should see a success message

### 6.4 Test Results

1. Navigate to `/results` or click "Results" in navigation
2. You should see:
   - List of all candidates
   - Vote counts
   - Current winner highlighted
   - Progress bars showing vote percentages

---

## Step 7: Deploy to Vercel (Optional)

### 7.1 Prepare for Deployment

1. **Create `.gitignore`** (if not exists) - Make sure `.env.local` is ignored
2. **Commit your code**:
   ```bash
   git add .
   git commit -m "Initial commit - Voting System"
   ```

### 7.2 Push to GitHub

1. Create a new repository on GitHub
2. Push your code:
   ```bash
   git remote add origin https://github.com/yourusername/your-repo.git
   git push -u origin main
   ```

### 7.3 Deploy on Vercel

1. Go to [Vercel Dashboard](https://vercel.com/)
2. Click "Add New Project"
3. Import your GitHub repository
4. Configure project:
   - **Framework Preset**: Next.js (auto-detected)
   - **Root Directory**: `./` (root)
   - **Build Command**: `npm run build` (auto-filled)
   - **Output Directory**: `.next` (auto-filled)
5. **Add Environment Variables**:
   - Click "Environment Variables"
   - Add all variables from your `.env.local`:
     - `NEXT_PUBLIC_CONTRACT_ADDRESS`
     - `POLYGON_RPC_URL`
     - `PRIVATE_KEY`
     - `NEXT_PUBLIC_RPC_URL`
     - `NEXT_PUBLIC_NETWORK_ID`
     - `NEXT_PUBLIC_CHAIN_NAME`
     - `POLYGONSCAN_API_KEY` (optional)
6. Click "Deploy"
7. Wait for deployment (usually 2-3 minutes)
8. Your app will be live at: `https://your-project.vercel.app`

### 7.4 Verify Deployment

1. Visit your Vercel URL
2. Test all functionality:
   - Wallet connection
   - Admin functions
   - Voting
   - Results

---

## Troubleshooting

### Issue: "Contract address not configured"

**Solution:**
- Check that `NEXT_PUBLIC_CONTRACT_ADDRESS` is set in `.env.local`
- Restart the dev server after changing env variables
- Make sure the address starts with `0x` and is 42 characters long

### Issue: "RPC URL not configured"

**Solution:**
- Verify `POLYGON_RPC_URL` and `NEXT_PUBLIC_RPC_URL` are set
- Test your RPC URL by visiting it in a browser (should return JSON)
- Try using a public RPC as backup: `https://rpc-mumbai.maticvigil.com`

### Issue: "MetaMask not detected"

**Solution:**
- Install MetaMask browser extension
- Refresh the page
- Make sure MetaMask is unlocked
- Try a different browser (Chrome/Firefox recommended)

### Issue: "Wrong network"

**Solution:**
- Click "Switch Network" button in the app
- Or manually add Polygon Mumbai to MetaMask (see Step 4.2)
- Make sure `NEXT_PUBLIC_NETWORK_ID` matches your network (80001 for Mumbai)

### Issue: "Insufficient funds"

**Solution:**
- Get testnet MATIC from [Polygon Faucet](https://faucet.polygon.technology/)
- Make sure your wallet has enough MATIC for gas fees
- Check your balance on [Polygonscan](https://mumbai.polygonscan.com/)

### Issue: "You are not authorized"

**Solution:**
- Make sure the connected wallet is the contract admin
- Check admin address: `await contract.admin()` in console
- Verify `PRIVATE_KEY` in `.env.local` matches admin wallet

### Issue: "Transaction failed"

**Solution:**
- Check MetaMask for error details
- Ensure you have enough MATIC for gas
- Verify you're on the correct network
- Check contract address is correct
- Look at transaction on Polygonscan for details

### Issue: Build errors on Vercel

**Solution:**
- Check build logs in Vercel dashboard
- Ensure all environment variables are set
- Verify `package.json` has all dependencies
- Check that TypeScript errors are resolved locally first

### Issue: API routes not working

**Solution:**
- Verify environment variables are set in Vercel
- Check server logs in Vercel dashboard
- Ensure `PRIVATE_KEY` is set (for admin operations)
- Verify RPC URL is accessible

---

## Quick Command Reference

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Deploy contract (from Solidity-Voting-System directory)
cd Solidity-Voting-System
npm run deploy:polygon-mumbai

# Verify contract
npm run verify:polygon-mumbai
```

---

## Next Steps After Setup

1. ✅ Test all functionality locally
2. ✅ Register test voters
3. ✅ Add candidates
4. ✅ Cast test votes
5. ✅ Verify results display correctly
6. ✅ Deploy to Vercel
7. ✅ Share with users!

---

## Support

If you encounter any issues:
1. Check the [Troubleshooting](#troubleshooting) section
2. Review error messages in browser console (F12)
3. Check server logs in terminal
4. Verify all environment variables are correct
5. Ensure contract is deployed and address is correct

---

**Congratulations! Your Blockchain Voting System is now running! 🎉**
