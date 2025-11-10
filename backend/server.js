const express = require('express');
const cors = require('cors');
const { ethers } = require('ethers');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

let provider;
let contract;
let contractAddress;

const CONTRACT_ABI = JSON.parse(
  fs.readFileSync(
    path.join(__dirname, '../artifacts/contracts/BlockchainBank.sol/BlockchainBank.json'),
    'utf8'
  )
).abi;

function hashPassword(password) {
  return crypto.createHash('sha256').update(password).digest('hex');
}

function initializeBlockchain() {
  try {
    provider = new ethers.JsonRpcProvider('http://127.0.0.1:8545');
    
    const deployedAddressPath = path.join(__dirname, 'contract-address.txt');
    if (fs.existsSync(deployedAddressPath)) {
      contractAddress = fs.readFileSync(deployedAddressPath, 'utf8').trim();
      contract = new ethers.Contract(contractAddress, CONTRACT_ABI, provider);
      console.log('Contrato conectado em:', contractAddress);
    } else {
      console.log('Arquivo de endereco do contrato nao encontrado');
    }
  } catch (error) {
    console.error('Erro ao inicializar blockchain:', error);
  }
}

app.post('/api/register', async (req, res) => {
  try {
    const { username, password, privateKey } = req.body;
    
    if (!username || !password || !privateKey) {
      return res.status(400).json({ error: 'Todos os campos sao obrigatorios' });
    }
    
    const wallet = new ethers.Wallet(privateKey, provider);
    const contractWithSigner = contract.connect(wallet);
    
    const passwordHash = hashPassword(password);
    
    const tx = await contractWithSigner.registerUser(username, passwordHash);
    await tx.wait();
    
    const [retrievedUsername, balance] = await contractWithSigner.getUserInfo();
    
    res.json({
      success: true,
      message: 'Usuario registrado com sucesso',
      user: {
        address: wallet.address,
        username: retrievedUsername,
        balance: balance.toString()
      }
    });
  } catch (error) {
    console.error('Erro no registro:', error);
    res.status(500).json({ 
      error: 'Erro ao registrar usuario',
      details: error.message 
    });
  }
});

app.post('/api/login', async (req, res) => {
  try {
    const { password, privateKey } = req.body;
    
    if (!password || !privateKey) {
      return res.status(400).json({ error: 'Senha e chave privada sao obrigatorias' });
    }
    
    const wallet = new ethers.Wallet(privateKey, provider);
    const contractWithSigner = contract.connect(wallet);
    
    const isRegistered = await contract.isUserRegistered(wallet.address);
    if (!isRegistered) {
      return res.status(404).json({ error: 'Usuario nao encontrado' });
    }
    
    const passwordHash = hashPassword(password);
    const isValid = await contractWithSigner.login(passwordHash);
    
    if (!isValid) {
      return res.status(401).json({ error: 'Senha incorreta' });
    }
    
    const [username, balance] = await contractWithSigner.getUserInfo();
    
    res.json({
      success: true,
      message: 'Login realizado com sucesso',
      user: {
        address: wallet.address,
        username: username,
        balance: balance.toString()
      }
    });
  } catch (error) {
    console.error('Erro no login:', error);
    res.status(500).json({ 
      error: 'Erro ao fazer login',
      details: error.message 
    });
  }
});

app.post('/api/transfer', async (req, res) => {
  try {
    const { toUsername, amount, privateKey } = req.body;
    
    if (!toUsername || !amount || !privateKey) {
      return res.status(400).json({ error: 'Todos os campos sao obrigatorios' });
    }
    
    const wallet = new ethers.Wallet(privateKey, provider);
    const contractWithSigner = contract.connect(wallet);
    
    const tx = await contractWithSigner.transferByUsername(toUsername, amount);
    await tx.wait();
    
    const balance = await contractWithSigner.getBalance();
    
    res.json({
      success: true,
      message: 'Transferencia realizada com sucesso',
      newBalance: balance.toString()
    });
  } catch (error) {
    console.error('Erro na transferencia:', error);
    res.status(500).json({ 
      error: 'Erro ao realizar transferencia',
      details: error.message 
    });
  }
});

app.get('/api/balance/:privateKey', async (req, res) => {
  try {
    const { privateKey } = req.params;
    
    const wallet = new ethers.Wallet(privateKey, provider);
    const contractWithSigner = contract.connect(wallet);
    
    const balance = await contractWithSigner.getBalance();
    const [username] = await contractWithSigner.getUserInfo();
    
    res.json({
      success: true,
      balance: balance.toString(),
      username: username
    });
  } catch (error) {
    console.error('Erro ao buscar saldo:', error);
    res.status(500).json({ 
      error: 'Erro ao buscar saldo',
      details: error.message 
    });
  }
});

app.get('/api/network-info', async (req, res) => {
  try {
    const totalSupply = await contract.getTotalSupply();
    
    res.json({
      success: true,
      contractAddress: contractAddress,
      totalSupply: totalSupply.toString()
    });
  } catch (error) {
    console.error('Erro ao buscar informacoes da rede:', error);
    res.status(500).json({ 
      error: 'Erro ao buscar informacoes da rede',
      details: error.message 
    });
  }
});

app.get('/api/accounts', async (req, res) => {
  try {
    // Para rede local Hardhat, as chaves privadas são previsíveis e conhecidas
    // Estas são as 10 primeiras contas de teste geradas pelo Hardhat
    const hardhatAccounts = [
      { address: '0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266', privateKey: 'ac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80' },
      { address: '0x70997970C51812dc3A010C7d01b50e0d17dc79C8', privateKey: '59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d' },
      { address: '0x3C44CdDdB6a900fa2b585dd299e03d12FA4293BC', privateKey: '5de4111afa1a4b94908f83103eb1f1706367c2e68ca870fc3fb9a804cdab365a' },
      { address: '0x90F79bf6EB2c4f870365E785982E1f101E93b906', privateKey: '7c852118294e51e653712a81e05800f419141751be58f605c371e15141b007a6' },
      { address: '0x15d34AAf54267DB7D7c367839AAf71A00a2C6A65', privateKey: '47e179ec197488593b187f80a00eb0da91f1b9d0b13f8733639f19c30a34926a' },
      { address: '0x9965507D1a55bcC2695C58ba16FB37d819B0A4dc', privateKey: '8b3a350cf5c34c9194ca85829a2df0ec3153be0318b5e2d3348e872092edffba' },
      { address: '0x976EA74026E726554dB657fA54763abd0C3a0aa9', privateKey: '92db14e403b83dfe3df233f83dfa3a0d7096f21ca9b0d6d6b8d88b2b4ec1564e' },
      { address: '0x14dC79964da2C08b23698B3D3cc7Ca32193d9955', privateKey: '4bbbf85ce3377467afe5d46f804f221813b2bb87f24d81f60f1fcdbf7cbf4356' },
      { address: '0x23618e81E3f5cdF7f54C3d65f7FBc0aBf5B21E8f', privateKey: 'dbda1821b80551c9d65939329250298aa3472ba22feea921c0cf5d620ea67b97' },
      { address: '0xa0Ee7A142d267C1f36714E4a8F75612F20a79720', privateKey: '2a871d0798f97d79848a013d4936a73bf4cc922c825d33c1cf7073dff6d409c6' }
    ];
    
    const accountsWithBalance = await Promise.all(
      hardhatAccounts.map(async (account) => {
        const balance = await provider.getBalance(account.address);
        return {
          address: account.address,
          privateKey: account.privateKey,
          balance: ethers.formatEther(balance)
        };
      })
    );
    
    res.json({
      success: true,
      accounts: accountsWithBalance
    });
  } catch (error) {
    console.error('Erro ao buscar contas:', error);
    res.status(500).json({ 
      error: 'Erro ao buscar contas',
      details: error.message 
    });
  }
});

initializeBlockchain();

app.listen(PORT, () => {
  console.log(`Servidor backend rodando na porta ${PORT}`);
  console.log(`API disponivel em http://localhost:${PORT}`);
});
