const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  const totalSupply = 1000000;
  
  console.log("========================================");
  console.log("Iniciando deploy do contrato BlockchainBank...");
  console.log("Total Supply da Rede:", totalSupply);
  console.log("========================================");
  
  const BlockchainBank = await hre.ethers.getContractFactory("BlockchainBank");
  const blockchainBank = await BlockchainBank.deploy(totalSupply);
  
  await blockchainBank.waitForDeployment();
  
  const address = await blockchainBank.getAddress();
  
  console.log("\nContrato implantado com sucesso!");
  console.log("Endereco do contrato:", address);
  
  const contractAddressPath = path.join(__dirname, "../backend/contract-address.txt");
  fs.writeFileSync(contractAddressPath, address);
  console.log("\nEndereco salvo em:", contractAddressPath);
  
  console.log("\n========================================");
  console.log("Deploy concluido! Voce pode agora:");
  console.log("1. Iniciar o backend: node backend/server.js");
  console.log("2. Iniciar o frontend: cd frontend && python3 -m http.server 8000");
  console.log("========================================");
  
  return address;
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
