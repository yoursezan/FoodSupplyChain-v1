Below is a complete, well-formatted and beginner-friendly README.md file for your GitHub repository. It covers everything step-by-step so that even a total beginner can run Food Supply Chain DApp.

# 🥦 Food Supply Chain DApp

A decentralized application (DApp) that allows secure tracking of food products through the supply chain using Ethereum smart contracts.

## 🔗 Live Features
- Add product info (from farmers)
- Add warehouse details (arrival time, weight check, etc.)
- Add retailer info (final sale)
- Search product by batch ID
- Transparent data stored on local blockchain via Foundry + Anvil

---

## 🚀 Getting Started

### 🧾 Prerequisites

- [Git](https://git-scm.com/) installed on your system
- [Node.js and npm](https://nodejs.org/en/) installed
- [VS Code](https://code.visualstudio.com/)
- [MetaMask](https://metamask.io/) extension installed in your browser

---

## 🔄 0. Clone the Repository

Fork this repo and clone it to your local machine:

```bash
git clone https://github.com/your-username/FoodSupplyChain.git
cd FoodSupplyChain
```

## 📦 1. Install Dependencies

Install all necessary Node packages (from `package.json`):

```bash
npm install
```

## 🛠️ 2. Install Foundry

Foundry is a blazing fast, portable and modular toolkit for Ethereum application development.

### If you don't have Foundry installed:

```bash
curl -L https://foundry.paradigm.xyz | bash
foundryup
```

After installation:

```bash
cd Blockchain
```

## 🌍 3. Setup Live Server for Frontend

 1. Install Live Server extension in VS Code:

 2. Open VS Code

 3. Go to Extensions (`Ctrl+Shift+X`)

 4. Search for **Live Server** and install it

 5. Go to **frontend/index.html**

 6. Right-click > **"Open with Live Server"**


## 🔌 4. Run Local Blockchain with Anvil

In a terminal, go into the Blockchain directory:

```bash
cd Blockchain
anvil
```

This will start a local Ethereum blockchain (like Ganache). You'll see 20 accounts with 10000 ETH each.



---

## 🔐 5. Set Up Environment Variables

In the `Blockchain` folder, create a file named `.env` and add:

```env
DEPLOYER_PRIVATE_KEY="0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80"
```

💡 You can also use any other private key from the accounts shown in the Anvil terminal.

Then, apply the environment variable by running:

```bash
source .env
```


---

## 🚀 6. Deploy the Smart Contract to Anvil

Make sure Anvil is running (see Step 4), and the environment variable is loaded (see Step 5).

Then, in the `Blockchain` directory, deploy the smart contract using the following command:

```bash
forge script script/FoodSupplyChain.s.sol:DeployFoodSupplyChain --rpc-url http://127.0.0.1:8545 --private-key $DEPLOYER_PRIVATE_KEY --broadcast
```

📦 This will compile and deploy your smart contract to the local Anvil blockchain, and you’ll see the deployed contract address printed in the terminal.



---

## 🦊 7. Connect MetaMask to Anvil

To interact with the deployed contract, follow these steps:

### 🔗 Add Anvil Local Network to MetaMask

1. Open MetaMask in your browser.
2. Click your profile icon → **Settings** → **Networks** → **Add a Network Manually**.
3. Fill in the network details:

```
Network Name:     Anvil Localhost
RPC URL:          http://127.0.0.1:8545
Chain ID:         31337
Currency Symbol:  ETH
```

4. Click **Save**.

### 🔑 Import Anvil Account to MetaMask

1. In the Anvil terminal, copy one of the private keys shown.
2. In MetaMask, go to **Accounts** → **Import Account**.
3. Paste the private key.
4. You should now see an account with 10,000 ETH (Anvil test ether).

🎉 You're now ready to interact with the DApp using MetaMask connected to your local Anvil blockchain!

---



---

## ✅ Import Anvil Accounts

1. Copy a private key from the Anvil terminal (displayed when Anvil starts).
2. In MetaMask:
   - Click your profile icon → **Import Account**
   - Paste the private key and click **Import**
3. You should now see your Anvil account with test ETH inside MetaMask.

---

## 🌐 8. Interact With the DApp

1. Open `frontend/index.html` in **VS Code**.
2. Right-click the file → Click **"Open with Live Server"**.
3. A browser window will open with the DApp interface.
4. Connect your MetaMask wallet (which is connected to Anvil).
5. 🎯 You can now:
   - ✅ Add product details
   - ✅ Add warehouse information
   - ✅ Add retailer data
   - ✅ Search products by Batch ID

---

## 🗂️ Project Structure Overview

```bash
food-supply-chain-1/
├── Blockchain/        # Smart contracts and Foundry scripts
├── contracts/         # Hardhat backup contract (not used)
├── frontend/          # Web frontend (HTML, JS, CSS)
├── scripts/           # Hardhat deployment (optional)
├── test/              # Test directory (optional)
├── hardhat.config.js
├── package.json
└── .gitignore
```

---

## 👨‍👩‍👧‍👦 Contributors

- 👨‍🏫 **Supervisor**: Prof. Dr. Md. Ahsan Habib Tareq  
- 👨‍💼 **Co-Supervisor**: Mr. Md. Rajibul Palas  
- 👨‍💻 **Team**: ChainMinds

---

## 📝 License

This project is licensed under the **MIT License**.

---

## 🙋 Need Help?
 
Feel free to open an issue or contact [@yoursezan](https://github.com/yoursezan) for support.

---



