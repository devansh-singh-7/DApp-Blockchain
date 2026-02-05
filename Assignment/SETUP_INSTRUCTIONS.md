# 📝 Complete Setup Instructions

## Step-by-Step Guide to Run This DApp

### 1️⃣ Install Node.js
1. Go to [nodejs.org](https://nodejs.org/)
2. Download the LTS version (Long Term Support)
3. Run the installer
4. Verify installation:
   ```bash
   node --version
   npm --version
   ```

### 2️⃣ Install MetaMask
1. Go to [metamask.io](https://metamask.io/download/)
2. Install the browser extension (Chrome/Firefox/Edge)
3. Create a new wallet or import existing one
4. Save your seed phrase securely
5. Add test network (Sepolia) if needed:
   - Open MetaMask
   - Click network dropdown
   - Enable "Show test networks"
   - Select Sepolia

### 3️⃣ Get Test ETH (for Sepolia Testnet)
1. Go to [sepoliafaucet.com](https://sepoliafaucet.com/)
2. Enter your wallet address
3. Request test ETH (free)
4. Wait for confirmation

### 4️⃣ Deploy Your Smart Contract
You can use Remix IDE (easiest for beginners):

1. Go to [remix.ethereum.org](https://remix.ethereum.org/)
2. Create a new file: `SimpleStorage.sol`
3. Paste this code:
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
4. Click "Compile SimpleStorage.sol"
5. Go to "Deploy & Run Transactions" tab
6. Select "Injected Provider - MetaMask"
7. Click "Deploy" and confirm in MetaMask
8. **Copy the contract address** (you'll need this!)
9. **Copy the ABI**: Click "ABI" button below the contract

### 5️⃣ Install Project Dependencies

```bash
# Open terminal/command prompt
# Navigate to project folder
cd "c:\Users\user-13\Desktop\Devansh TY IT\Blockchain\Assignment"

# Install all dependencies
npm install
```

This installs:
- React & ReactDOM
- Vite (build tool)
- Tailwind CSS (styling)
- ethers.js (blockchain library)
- Other dev dependencies

### 6️⃣ Configure Your Contract Details

**A) Update Contract Address:**
1. Open: `src/config/contractConfig.js`
2. Replace the contract address with yours:
   ```javascript
   export const CONTRACT_ADDRESS = "0xYourActualContractAddressHere";
   ```
3. Update chain ID if needed:
   - Sepolia Testnet: `11155111`
   - Localhost (Hardhat): `31337`
   - Ethereum Mainnet: `1`

**B) Update Contract ABI:**
1. Open: `src/abi/contractABI.json`
2. Delete everything
3. Paste your contract's ABI from Remix
4. Make sure it's valid JSON (no syntax errors)

### 7️⃣ Run the Development Server

```bash
npm run dev
```

Expected output:
```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

The browser should open automatically to `http://localhost:3000`

### 8️⃣ Test the DApp

1. **Connect Wallet**
   - Click "Connect Wallet"
   - MetaMask popup appears
   - Click "Next" and "Connect"
   - Your address appears in the header

2. **Read from Blockchain**
   - Click "Get Current Value"
   - Should show current value (probably 0 initially)
   - No MetaMask popup (reading is free!)

3. **Write to Blockchain**
   - Enter a number (e.g., 42)
   - Click "Update Value"
   - MetaMask popup appears
   - Review the gas fee
   - Click "Confirm"
   - Wait for transaction confirmation
   - Success message appears
   - Value updates automatically

## 🐛 Troubleshooting

### Problem: "MetaMask is not installed"
**Solution**: Install MetaMask extension and refresh the page

### Problem: "User rejected the request"
**Solution**: You clicked "Reject" in MetaMask. Try again and click "Confirm"

### Problem: "Insufficient funds for gas"
**Solution**: Get more test ETH from a faucet

### Problem: "Network error" or "Wrong network"
**Solution**: 
1. Open MetaMask
2. Click network dropdown
3. Switch to Sepolia (or the network you deployed to)

### Problem: "Cannot read properties of undefined"
**Solution**: 
1. Check contract address is correct
2. Check ABI is correct
3. Make sure contract is deployed on the selected network

### Problem: Port 3000 is already in use
**Solution**: 
1. Close any other apps using port 3000
2. Or edit `vite.config.js` and change port to 3001

### Problem: npm install fails
**Solution**: 
1. Delete `node_modules` folder
2. Delete `package-lock.json`
3. Run `npm install` again

## 📋 Commands Reference

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Stop the server
Ctrl + C (in terminal)
```

## ✅ Success Checklist

Before submission, verify:
- [ ] App runs without errors
- [ ] Wallet connects successfully
- [ ] Can read value from contract
- [ ] Can write value to contract
- [ ] Transaction confirmation works
- [ ] UI is responsive on mobile
- [ ] Error messages display correctly
- [ ] Code is well-commented
- [ ] README.md is complete
- [ ] Screenshots taken for submission

## 🎯 For Viva/Demo

Be prepared to explain:
1. **What is a DApp?** - Decentralized application running on blockchain
2. **What is ethers.js?** - JavaScript library for Ethereum interaction
3. **What is MetaMask?** - Crypto wallet and gateway to blockchain apps
4. **What is gas?** - Fee paid to miners for processing transactions
5. **What is ABI?** - Interface definition for smart contract functions
6. **Provider vs Signer** - Provider reads, Signer signs transactions
7. **Why Tailwind?** - Utility-first CSS for rapid UI development
8. **Why Vite?** - Fast build tool and dev server for React

## 📚 Additional Resources

- [ethers.js Documentation](https://docs.ethers.org/v6/)
- [MetaMask Documentation](https://docs.metamask.io/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [React Documentation](https://react.dev/)
- [Solidity Documentation](https://docs.soliditylang.org/)

## 💡 Tips for Success

1. **Test on testnet first** - Never use real ETH for learning
2. **Keep your seed phrase safe** - Never share it with anyone
3. **Read the comments** - Every function has detailed explanations
4. **Start simple** - Get basic read/write working first
5. **Use console.log** - Debug issues by checking browser console
6. **Ask for help** - Blockchain development has a learning curve!

---

**Good luck with your assignment! 🚀**
