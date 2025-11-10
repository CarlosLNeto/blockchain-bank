// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract BlockchainBank {
    address public owner;
    uint256 public totalSupply;
    uint256 public constant INITIAL_BALANCE = 10;
    
    struct User {
        string username;
        string passwordHash;
        uint256 balance;
        bool exists;
    }
    
    mapping(address => User) public users;
    mapping(string => address) public usernameToAddress;
    
    event UserRegistered(address indexed userAddress, string username, uint256 balance);
    event Transfer(address indexed from, address indexed to, uint256 amount);
    event Login(address indexed userAddress, string username);
    
    constructor(uint256 _totalSupply) {
        owner = msg.sender;
        totalSupply = _totalSupply;
    }
    
    modifier onlyRegistered() {
        require(users[msg.sender].exists, "Usuario nao registrado");
        _;
    }
    
    function registerUser(string memory _username, string memory _passwordHash) public {
        require(!users[msg.sender].exists, "Usuario ja registrado");
        require(usernameToAddress[_username] == address(0), "Nome de usuario ja existe");
        require(totalSupply >= INITIAL_BALANCE, "Saldo insuficiente na rede");
        
        users[msg.sender] = User({
            username: _username,
            passwordHash: _passwordHash,
            balance: INITIAL_BALANCE,
            exists: true
        });
        
        usernameToAddress[_username] = msg.sender;
        totalSupply -= INITIAL_BALANCE;
        
        emit UserRegistered(msg.sender, _username, INITIAL_BALANCE);
    }
    
    function login(string memory _passwordHash) public view onlyRegistered returns (bool) {
        return keccak256(abi.encodePacked(users[msg.sender].passwordHash)) == 
               keccak256(abi.encodePacked(_passwordHash));
    }
    
    function getBalance() public view onlyRegistered returns (uint256) {
        return users[msg.sender].balance;
    }
    
    function getUserInfo() public view onlyRegistered returns (string memory, uint256) {
        User memory user = users[msg.sender];
        return (user.username, user.balance);
    }
    
    function transfer(address _to, uint256 _amount) public onlyRegistered {
        require(users[_to].exists, "Destinatario nao registrado");
        require(users[msg.sender].balance >= _amount, "Saldo insuficiente");
        require(_amount > 0, "Valor deve ser maior que zero");
        
        users[msg.sender].balance -= _amount;
        users[_to].balance += _amount;
        
        emit Transfer(msg.sender, _to, _amount);
    }
    
    function transferByUsername(string memory _toUsername, uint256 _amount) public onlyRegistered {
        address toAddress = usernameToAddress[_toUsername];
        require(toAddress != address(0), "Usuario destinatario nao encontrado");
        transfer(toAddress, _amount);
    }
    
    function getTotalSupply() public view returns (uint256) {
        return totalSupply;
    }
    
    function isUserRegistered(address _address) public view returns (bool) {
        return users[_address].exists;
    }
    
    function getUsernameByAddress(address _address) public view returns (string memory) {
        require(users[_address].exists, "Usuario nao encontrado");
        return users[_address].username;
    }
}
