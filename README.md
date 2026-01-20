# Blockchain Voting System - Full Stack Application

A decentralized voting system built with Next.js, TypeScript, and deployed on Polygon. The frontend and backend are integrated into a single Next.js application that can be deployed to Vercel.

## 🚀 Quick Start

**New to the project?** Start here:
1. 📖 Read the **[Complete Setup Guide](./SETUP_GUIDE.md)** for detailed step-by-step instructions
2. ✅ Use the **[Setup Checklist](./SETUP_CHECKLIST.md)** to track your progress
3. ⚡ Or follow the quick steps below

### Quick Setup (5 minutes)

```bash
# 1. Install dependencies
npm install

# 2. Create .env.local file (see .env.example)
# Add your contract address, RPC URL, and private key

# 3. Run development server
npm run dev

# 4. Open http://localhost:3000
```

**For detailed instructions, see [SETUP_GUIDE.md](./SETUP_GUIDE.md)**

## Features

- **Admin Dashboard**: Register voters and add candidates
- **Voting Interface**: Registered voters can cast their vote
- **Results Display**: Real-time voting results with winner highlighting
- **Wallet Integration**: MetaMask connection with automatic network switching
- **Polygon Network**: Deployed on Polygon Mumbai (testnet) or Polygon Mainnet

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes (Serverless Functions)
- **Blockchain**: ethers.js v6, Polygon Network
- **Deployment**: Vercel

## Prerequisites

- Node.js 18.x or 20.x
- MetaMask browser extension
- Polygon testnet MATIC (for Mumbai) or Mainnet MATIC
- Deployed Voting smart contract on Polygon
- Alchemy/Infura account (for RPC endpoint)

## Installation

1. Install dependencies:
```bash
npm install
```

2. Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

3. Configure environment variables in `.env.local`:
```env
NEXT_PUBLIC_CONTRACT_ADDRESS=0x...  # Your deployed contract address
POLYGON_RPC_URL=https://polygon-mumbai.g.alchemy.com/v2/YOUR_KEY
PRIVATE_KEY=your_admin_private_key_without_0x
NEXT_PUBLIC_RPC_URL=https://polygon-mumbai.g.alchemy.com/v2/YOUR_KEY
NEXT_PUBLIC_NETWORK_ID=80001  # 80001 for Mumbai, 137 for Mainnet
NEXT_PUBLIC_CHAIN_NAME=Polygon Mumbai
```

## Development

Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Building

Build for production:
```bash
npm run build
```

Start production server:
```bash
npm start
```

## Deployment to Vercel

1. Push your code to GitHub/GitLab/Bitbucket
2. Import your repository in Vercel
3. Configure environment variables in Vercel dashboard:
   - `NEXT_PUBLIC_CONTRACT_ADDRESS`
   - `POLYGON_RPC_URL`
   - `PRIVATE_KEY` (for admin operations)
   - `NEXT_PUBLIC_RPC_URL`
   - `NEXT_PUBLIC_NETWORK_ID`
   - `NEXT_PUBLIC_CHAIN_NAME`
4. Deploy!

Vercel will automatically detect Next.js and configure the build settings.

## Smart Contract Deployment

To deploy the smart contract to Polygon:

1. Navigate to the `Solidity-Voting-System` directory
2. Update `hardhat.config.js` with your Polygon RPC URL
3. Deploy:
```bash
npm run deploy:polygon-mumbai  # For testnet
# or
npm run deploy:polygon  # For mainnet
```

4. Update the contract address in your `.env.local` file

## Project Structure

```
├── app/
│   ├── api/              # Next.js API routes (serverless functions)
│   ├── admin/            # Admin dashboard page
│   ├── results/         # Results page
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Home/Voting page
│   └── globals.css      # Global styles
├── components/
│   ├── Admin/           # Admin components
│   ├── Voter/           # Voting components
│   ├── Results/         # Results components
│   ├── Wallet/          # Wallet connection components
│   └── Common/          # Shared components
├── contexts/            # React contexts (Web3)
├── hooks/               # Custom React hooks
├── lib/
│   ├── config/          # Blockchain configuration
│   ├── services/        # Contract service
│   └── utils/           # Utility functions
└── Solidity-Voting-System/  # Smart contract project
```

## API Routes

- `GET /api/candidates` - Get all candidates
- `GET /api/candidates/[id]` - Get specific candidate
- `GET /api/candidates/winner` - Get winning candidate
- `GET /api/voter/status/[address]` - Get voter status
- `POST /api/admin/register-voter` - Register a voter (admin only)
- `POST /api/admin/add-candidate` - Add a candidate (admin only)
- `POST /api/admin/check` - Check if address is admin

## Usage

1. **As Admin**:
   - Connect your wallet (must be the contract admin)
   - Navigate to `/admin`
   - Register voters and add candidates

2. **As Voter**:
   - Connect your wallet
   - Ensure you're on Polygon network
   - Navigate to home page (`/`)
   - Cast your vote (if registered)

3. **View Results**:
   - Navigate to `/results`
   - See real-time vote counts and winner

## Network Configuration

The app automatically prompts users to switch to Polygon network if they're on a different network. For Mumbai testnet, users need to add the network to MetaMask:

- **Chain ID**: 80001
- **RPC URL**: https://rpc-mumbai.maticvigil.com
- **Currency**: MATIC
- **Explorer**: https://mumbai.polygonscan.com

## Security Notes

- Admin private key should NEVER be exposed in client-side code
- All admin operations are performed server-side via API routes
- User transactions are signed client-side via MetaMask
- Always verify contract addresses before deploying

## License

MIT
