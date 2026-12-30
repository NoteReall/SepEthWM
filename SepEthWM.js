const axios = require('axios');

const rpcUrl = 'https://ethereum-sepolia-rpc.publicnode.com';

const getAddressInfo = async (address, wallet) => {
    try {
        const response = await axios.post(rpcUrl, {
            jsonrpc: '2.0',
            method: 'eth_getBalance',
            params: [address, 'latest'],
            id: 1
        });

        const hexBalance = response.data.result;
        const weiBalance = BigInt(hexBalance);
        const ethBalance = Number(weiBalance) / 1e18;

        console.log(`sETH Balance for ${wallet} ${address}: ${ethBalance}`);
    } catch (error) {
        console.error(`Error retrieving balance for ${wallet} ${address}:`, error.message);
    }
};

const wallets = [
    { address: "0x9605Eb87772d1d04B7bF4f3a24B14D49E7BcF004", name: "Main" },
    { address: "0x2A9de8E39DCF819A11fE1ad92a6eD339DB6efA43", name: "Sepolia 1" },
    { address: "0x5c6302924F00005A05724ef3Fa9d615032766Eb6", name: "Sepolia 2" },
    { address: "0x834F6Dc5CAA11df7ff42e3b4CEe13aba8daE448e", name: "Sepolia 3" },
    { address: "0x810E7c33176e60D1A2b74a6682a5013b6d5fb099", name: "Sepolia 4" },
    { address: "0x95e7C03593FDD1E48e1B3eAe925d2CB6CBa6807C", name: "Sepolia 5" },
    { address: "0xF9E722691C1B1f9c33056a5Ec1B291989c963936", name: "Sepolia 6" },
    { address: "0x145E50E76939F11c5DADE1A53d30F05CB14ED3Dc", name: "Sepolia 7" },
    { address: "0x471b24E6825Ad7724aD7097AEADd0EEc865b6686", name: "Sepolia 8" },
    { address: "0xC65671B5b8Ef0a7A6BF8414219BA7dd324881e32", name: "Sepolia 9" },
    { address: "0xCE160979c1ff31d747f5Df37f5ce218e4F67bc8C", name: "Sepolia 10"},
    { address: "0x8B62E919c5B4B972C1b8805dE722172cf8AE806e", name: "Sepolia 11"},
    { address: "0xcf733Ed58e5bF4b5A810342350c1313B757F6AE0", name: "Sepolia 12"},
    { address: "0xE26EdfB107b64FBf28538A45E05289c304098598", name: "Sepolia 13"},
    { address: "0x41FBF54874a9172eeBe1e0F18EE30e7C3aF78256", name: "Sepolia 14"},
    { address: "0x1954e0b91a1566D39a36431BF1D250c1a8D8bD9F", name: "Sepolia 15"},
    { address: "0x518C504B6500Cf16b2CeF7c62DCdcb0D1081ced1", name: "Sepolia 16"},
    { address: "0xcC6fF79545FB1A9a378DD949F95aabFB3e2fa84B", name: "Sepolia 17"}
];

const fetchEthBalances = async () => {
    console.clear();
    for (let wallet of wallets) {
        await getAddressInfo(wallet.address, wallet.name);
    }
};

fetchEthBalances();
setInterval(fetchEthBalances, 15000); 
