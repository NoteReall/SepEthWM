# Sepolia Wallet Balance Checker

I put this together a while back to save time checking all my Sepolia wallets at once instead of opening each address in a block explorer or wallet app one by one.

It queries the Ethereum Sepolia testnet via JSON-RPC (`eth_getBalance`) and prints out all wallet balances in the terminal every 15 seconds.

## Requirements

- [Node.js](https://nodejs.org/)
- `axios`

## Setup

1. Install dependencies:
   ```bash
   npm install axios
