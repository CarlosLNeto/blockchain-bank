const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("BlockchainBank", function () {
  let blockchainBank;
  let owner;
  let user1;
  let user2;
  const totalSupply = 1000000;

  beforeEach(async function () {
    [owner, user1, user2] = await ethers.getSigners();
    
    const BlockchainBank = await ethers.getContractFactory("BlockchainBank");
    blockchainBank = await BlockchainBank.deploy(totalSupply);
    await blockchainBank.waitForDeployment();
  });

  describe("Deployment", function () {
    it("Deve inicializar com o total supply correto", async function () {
      expect(await blockchainBank.getTotalSupply()).to.equal(BigInt(totalSupply));
    });

    it("Deve definir o owner correto", async function () {
      expect(await blockchainBank.owner()).to.equal(owner.address);
    });
  });

  describe("Registro de Usuario", function () {
    it("Deve registrar um novo usuario com saldo inicial", async function () {
      const username = "usuario1";
      const passwordHash = "hash123";
      
      await blockchainBank.connect(user1).registerUser(username, passwordHash);
      
      const [retrievedUsername, balance] = await blockchainBank.connect(user1).getUserInfo();
      expect(retrievedUsername).to.equal(username);
      expect(balance).to.equal(BigInt(10));
    });

    it("Nao deve permitir registro duplicado", async function () {
      await blockchainBank.connect(user1).registerUser("usuario1", "hash123");
      
      await expect(
        blockchainBank.connect(user1).registerUser("usuario2", "hash456")
      ).to.be.revertedWith("Usuario ja registrado");
    });
  });

  describe("Transferencias", function () {
    beforeEach(async function () {
      await blockchainBank.connect(user1).registerUser("usuario1", "hash123");
      await blockchainBank.connect(user2).registerUser("usuario2", "hash456");
    });

    it("Deve transferir fundos entre usuarios", async function () {
      await blockchainBank.connect(user1).transfer(user2.address, 5);
      
      expect(await blockchainBank.connect(user1).getBalance()).to.equal(BigInt(5));
      expect(await blockchainBank.connect(user2).getBalance()).to.equal(BigInt(15));
    });

    it("Deve transferir por username", async function () {
      await blockchainBank.connect(user1).transferByUsername("usuario2", 3);
      
      expect(await blockchainBank.connect(user1).getBalance()).to.equal(BigInt(7));
      expect(await blockchainBank.connect(user2).getBalance()).to.equal(BigInt(13));
    });

    it("Nao deve permitir transferencia com saldo insuficiente", async function () {
      await expect(
        blockchainBank.connect(user1).transfer(user2.address, 15)
      ).to.be.revertedWith("Saldo insuficiente");
    });
  });
});
