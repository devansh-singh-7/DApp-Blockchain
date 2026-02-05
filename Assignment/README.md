# Simple DApp - Blockchain Assignment

A beginner-friendly decentralized application (DApp) built with React, Tailwind CSS, and ethers.js for interacting with Ethereum smart contracts.

## 🚀 Features

- ✅ MetaMask wallet integration
- ✅ Read data from smart contract (no gas fees)
- ✅ Write data to smart contract (with transaction)
- ✅ Responsive UI with Tailwind CSS
- ✅ Loading states and error handling
- ✅ Transaction confirmation feedback
- ✅ Clean, commented code for easy understanding

## 📋 Prerequisites

Before you begin, make sure you have:

1. **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
2. **MetaMask** browser extension - [Install here](https://metamask.io/download/)
3. A **deployed smart contract** with:
   - A `getValue()` function (view)
   - A `setValue(uint256)` function (transaction)

## 🛠️ Installation & Setup

### Step 1: Create the Project

```bash
# Navigate to your project directory
cd "c:\Users\user-13\Desktop\Devansh TY IT\Blockchain\Assignment"

# Install dependencies
npm install
```

### Step 2: Configure Your Contract

1. Open `src/config/contractConfig.js`
2. Replace with your contract details:
   ```javascript
   export const CONTRACT_ADDRESS = "0xYourContractAddress";
   export const CHAIN_ID = 11155111; // Your network's chain ID
   ```

3. Open `src/abi/contractABI.json`
4. Replace with your contract's ABI (copy from Remix or Hardhat)

### Step 3: Run the Development Server

```bash
npm run dev
```

The app will open at: `http://localhost:3000`

## 📁 Project Structure

```
Assignment/
├── src/
│   ├── components/
│   │   ├── Header.jsx              # App header with wallet connection
│   │   └── ContractInteraction.jsx # Main contract interaction UI
│   ├── utils/
│   │   └── ethereum.js             # ethers.js utility functions
│   ├── abi/
│   │   └── contractABI.json        # Smart contract ABI
│   ├── config/
│   │   └── contractConfig.js       # Contract address and network config
│   ├── App.jsx                     # Main app component
│   ├── main.jsx                    # Entry point
│   └── index.css                   # Tailwind CSS imports
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## 📚 How Each File Works

### 1. **src/App.jsx** (Main Component)
- Manages wallet connection state
- Handles MetaMask account changes
- Renders Header and ContractInteraction components
- Shows error messages

### 2. **src/components/Header.jsx**
- Displays app name and wallet status
- Shows connected wallet address (shortened)
- Has "Connect Wallet" button

### 3. **src/components/ContractInteraction.jsx**
- Reads current value from blockchain (free)
- Updates value on blockchain (transaction with gas)
- Shows loading states and transaction status
- Auto-fetches value when wallet connects

### 4. **src/utils/ethereum.js**
- Contains all blockchain interaction functions
- `connectWallet()` - Connects to MetaMask
- `readValue()` - Reads from contract (no gas)
- `writeValue()` - Writes to contract (transaction)
- `formatAddress()` - Formats wallet address
- Event listeners for account/network changes

### 5. **src/config/contractConfig.js**
- Stores contract address
- Stores network/chain ID
- Easy to update for different deployments

### 6. **src/abi/contractABI.json**
- Contract ABI (Application Binary Interface)
- Tells ethers.js how to interact with the contract
- Copy this from Remix or Hardhat after compiling

## 🔧 Usage Flow

1. **Open the app** in your browser
2. **Click "Connect Wallet"** - MetaMask will prompt you
3. **Approve the connection** in MetaMask
4. **Read data**: Click "Get Current Value" (free, no gas)
5. **Write data**: 
   - Enter a new number
   - Click "Update Value"
   - Confirm transaction in MetaMask
   - Wait for confirmation
   - Value updates automatically

## 🎨 Tailwind CSS Classes Used

- **Container**: `container mx-auto px-4`
- **Cards**: `bg-white rounded-lg shadow-md p-6`
- **Buttons**: `bg-blue-600 text-white px-6 py-3 rounded-lg`
- **Gradient**: `bg-gradient-to-r from-blue-600 to-purple-600`
- **Responsive**: `md:flex-row` (mobile-first design)

## 🧪 Testing Checklist

- [ ] MetaMask connects successfully
- [ ] Wallet address displays correctly
- [ ] Read function works without gas
- [ ] Write function prompts MetaMask
- [ ] Transaction confirmation works
- [ ] Error handling works (reject transaction)
- [ ] Loading states appear correctly
- [ ] Responsive on mobile and desktop

## 🔒 Example Smart Contract (Solidity)

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract SimpleStorage {
    uint256 private value;

    function setValue(uint256 _newValue) public {
        value = _newValue;
    }

    function getValue() public view returns (uint256) {
        return value;
    }
}
```

## 📸 For Academic Submission

This project is perfect for:
- Screenshots of UI
- Code explanation in viva
- Demonstration of Web3 concepts
- Understanding ethers.js v6
- React + Blockchain integration

## 🚨 Common Issues & Solutions

### MetaMask not detected
- Make sure MetaMask extension is installed
- Refresh the page after installing

### Transaction fails
- Check you have enough ETH for gas
- Verify contract address is correct
- Ensure you're on the correct network

### "Invalid ABI" error
- Copy the complete ABI from your compiled contract
- Make sure it's valid JSON format

## 📦 Build for Production

```bash
npm run build
```

This creates a `dist/` folder with optimized production files.

## 🎓 Key Concepts Explained

1. **ethers.js**: Library for Ethereum interaction
2. **Provider**: Read-only connection to blockchain
3. **Signer**: Account that can sign transactions
4. **Contract**: JavaScript object representing your smart contract
5. **ABI**: Interface definition for contract functions
6. **Gas**: Fee paid for transactions (not for reading)

## 📝 License

This project is for educational purposes as part of a Blockchain assignment.

## 👨‍💻 Developer

Built by: Devansh
Course: TY IT - Blockchain Assignment

---

**Need help?** Check the comments in the code - every function is explained!
