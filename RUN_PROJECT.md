# How to Run the Project - Step by Step

This is a simplified, visual guide to get your project running quickly.

## 🎯 Goal
Get the voting system running on your local machine at `http://localhost:3000`

---

## Step 1: Open Terminal

Open your terminal/command prompt in the project root directory.

**Windows:** Right-click folder → "Open in Terminal" or "Open PowerShell here"  
**Mac/Linux:** Right-click folder → "Open in Terminal"

---

## Step 2: Install Dependencies

Type this command and press Enter:

```bash
npm install
```

**What this does:** Downloads and installs all required packages (Next.js, React, ethers.js, etc.)

**Wait for:** Installation to complete (usually 1-2 minutes)

**You'll see:** `added 500+ packages` when done

---

## Step 3: Create Environment File

### 3.1 Create the file

**Windows (PowerShell):**
```powershell
New-Item .env.local
```

**Mac/Linux:**
```bash
touch .env.local
```

**Or manually:** Create a new file named `.env.local` in the root directory

### 3.2 Add this content to `.env.local`:

```env
# Contract Address (you'll get this after deploying)
NEXT_PUBLIC_CONTRACT_ADDRESS=0x0000000000000000000000000000000000000000

# RPC URLs (BSC Testnet)
# You can use a public RPC, or an RPC provider like Ankr/QuickNode/etc.
BSC_RPC_URL=https://bsc-testnet.publicnode.com
NEXT_PUBLIC_RPC_URL=https://bsc-testnet.publicnode.com

# Network Settings (BSC Testnet)
NEXT_PUBLIC_NETWORK_ID=97
NEXT_PUBLIC_CHAIN_NAME=BNB Smart Chain Testnet

# Admin Private Key (your MetaMask wallet private key, without 0x)
PRIVATE_KEY=your_private_key_here_without_0x
```

### 3.3 Get Your RPC URL:

- Option A (quick): use `https://bsc-testnet.publicnode.com`
- Option B: use an RPC provider and choose **BSC Testnet**

### 3.4 Get Your Private Key:

1. Open MetaMask
2. Click the three dots (⋮) next to your account
3. Click "Account Details"
4. Click "Export Private Key"
5. Enter your password
6. Copy the key (remove the `0x` prefix if present)
7. Paste in `.env.local` as `PRIVATE_KEY`

---

## Step 4: Deploy Smart Contract (If Not Already Deployed)

### 4.1 Navigate to Contract Directory

```bash
cd Solidity-Voting-System
```

### 4.2 Install Contract Dependencies

```bash
npm install
```

### 4.3 Create Contract Environment File

Create `.env` file in `Solidity-Voting-System` directory:

```env
# BSC Testnet RPC (you can use a public RPC or an RPC provider)
BSC_TESTNET_RPC_URL=https://bsc-testnet.publicnode.com
PRIVATE_KEY=your_private_key_without_0x
BSCSCAN_API_KEY=your_api_key
```

### 4.4 Get Testnet tBNB

1. Get tBNB from a BSC Testnet faucet
2. Send it to your wallet address (you need it for gas fees)

### 4.5 Deploy Contract

```bash
npm run deploy:bsc-testnet
```

**Wait for:** Contract deployment (30-60 seconds)

**You'll see:** `Voting contract deployed to: 0x...`

### 4.6 Copy Contract Address

Copy the address that appears (starts with `0x`)

### 4.7 Update `.env.local`

Go back to root directory:
```bash
cd ..
```

Update `.env.local`:
```env
NEXT_PUBLIC_CONTRACT_ADDRESS=0xPASTE_YOUR_CONTRACT_ADDRESS_HERE
```

---

## Step 5: Add BSC Testnet Network to MetaMask

The app will prompt you, but you can add it manually:

1. Open MetaMask
2. Click network dropdown (top)
3. Click "Add Network" → "Add a network manually"
4. Enter:
   - **Network Name:** BNB Smart Chain Testnet
   - **RPC URL:** `https://bsc-testnet.publicnode.com`
   - **Chain ID:** `97`
   - **Currency Symbol:** `tBNB`
   - **Block Explorer:** `https://testnet.bscscan.com`
5. Click "Save"

---

## Step 6: Run the Application

### 6.1 Start the Server

In the root directory, run:

```bash
npm run dev
```

**You'll see:**
```
  ▲ Next.js 14.0.4
  - Local:        http://localhost:3000
  - Ready in 2.5s
```

### 6.2 Open Browser

Open your browser and go to:
```
http://localhost:3000
```

**You should see:** The Voting System homepage! 🎉

---

## Step 7: Test the Application

### 7.1 Connect Wallet

1. Click **"Connect Wallet"** button
2. MetaMask popup appears
3. Click **"Connect"**
4. If prompted, click **"Switch Network"** to BSC Testnet

**Expected:** Your wallet address appears in the top right

### 7.2 Test Admin (If You're Admin)

1. Click **"Admin"** in navigation
2. You should see admin dashboard
3. Try registering a voter or adding a candidate

### 7.3 Test Voting

1. Go to home page
2. If you see candidates, click **"Vote"**
3. Confirm transaction in MetaMask
4. Wait for confirmation

### 7.4 View Results

1. Click **"Results"** in navigation
2. See vote counts and winner

---

## ✅ Success Checklist

- [ ] `npm install` completed without errors
- [ ] `.env.local` file created with all variables
- [ ] Contract deployed and address added to `.env.local`
- [ ] MetaMask has BSC Testnet network added
- [ ] `npm run dev` starts successfully
- [ ] Browser opens to `http://localhost:3000`
- [ ] Can connect wallet
- [ ] Can see admin dashboard (if admin)
- [ ] Can vote (if registered)
- [ ] Can see results

---

## 🐛 Troubleshooting

### "Cannot find module" error
**Fix:** Run `npm install` again

### "Contract address not configured"
**Fix:** Check `.env.local` has `NEXT_PUBLIC_CONTRACT_ADDRESS` set

### "RPC URL not configured"
**Fix:** Verify `BSC_RPC_URL` and `NEXT_PUBLIC_RPC_URL` in `.env.local`

### MetaMask not connecting
**Fix:** 
- Make sure MetaMask is installed
- Refresh the page
- Check MetaMask is unlocked

### "Wrong network"
**Fix:** Click "Switch Network" button or manually switch to BSC Testnet

### Port 3000 already in use
**Fix:** 
```bash
# Kill the process using port 3000, or use a different port:
npm run dev -- -p 3001
```

---

## 📚 Need More Help?

- **Detailed Guide:** See [SETUP_GUIDE.md](./SETUP_GUIDE.md)
- **Checklist:** See [SETUP_CHECKLIST.md](./SETUP_CHECKLIST.md)
- **Quick Reference:** See [QUICK_START.md](./QUICK_START.md)

---

## 🎉 You're Done!

Your voting system should now be running. If you encounter any issues, check the troubleshooting section or refer to the detailed guides.

**Next Steps:**
1. Test all functionality
2. Register some voters
3. Add candidates
4. Cast votes
5. View results
6. Deploy to Vercel (optional)
