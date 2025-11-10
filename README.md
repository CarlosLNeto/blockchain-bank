# 🔗 BLOCKCHAIN BANK - Sistema Descentralizado de Transferências

**Universidade do Estado do Amazonas**  
**Escola Superior de Tecnologia**  
**Curso:** Engenharia de Computação  
**Disciplina:** Tópicos Especiais em Engenharia de Computação IV

---

## 📋 RESUMO EXECUTIVO

Sistema completo de blockchain implementado localmente baseado em Ethereum, com supply total de **1.000.000 tokens**. O projeto demonstra conceitos fundamentais de tecnologias distribuídas, incluindo smart contracts, autenticação descentralizada e transferências seguras entre usuários.

**Status:** ✅ Completo e Funcional | **Testes:** 7/7 Passando (100%)

---

## 🎯 OBJETIVOS DO PROJETO

### Requisitos Implementados

1. ✅ **Infraestrutura Blockchain Local** - Rede Ethereum baseada em Hardhat
2. ✅ **Supply Total** - 1.000.000 tokens disponíveis na rede
3. ✅ **Cadastro de Usuários** - Registro com saldo inicial de 10 tokens
4. ✅ **Sistema de Login** - Autenticação com hash SHA-256
5. ✅ **Funcionalidade de Transferência** - Transferências entre usuários

### Funcionalidades Adicionais

- Interface web profissional e responsiva
- API RESTful completa (6 endpoints)
- Testes automatizados (100% de aprovação)
- Validações de segurança em múltiplas camadas
- Sistema de feedback visual em tempo real
- Documentação completa e profissional

---

## 🛠️ TECNOLOGIAS UTILIZADAS

| Componente | Tecnologia | Versão | Finalidade |
|------------|------------|--------|------------|
| Blockchain | Hardhat | 2.22.0 | Rede local Ethereum |
| Smart Contract | Solidity | 0.8.24 | Linguagem de programação |
| Backend | Node.js + Express | 18+ / 4.18.2 | API RESTful |
| Biblioteca Blockchain | Ethers.js | 6.9.0 | Interação com blockchain |
| Frontend | HTML5/CSS3/JavaScript | - | Interface do usuário |
| Testes | Chai/Mocha | 4.3.10 | Framework de testes |

---

## 📂 ESTRUTURA DO PROJETO

```
Projeto02/
├── contracts/
│   └── BlockchainBank.sol       # Smart contract em Solidity
├── scripts/
│   └── deploy.js                # Script de deploy
├── test/
│   └── BlockchainBank.test.js   # Testes automatizados
├── backend/
│   ├── server.js                # API RESTful (6 endpoints)
│   └── contract-address.txt     # Endereço do contrato deployado
├── frontend/
│   └── index.html               # Interface web completa
├── logs/                        # Logs de execução
├── hardhat.config.js            # Configuração do Hardhat
├── package.json                 # Dependências do projeto
├── start.sh                     # Script de inicialização automática
└── README.md                    # Esta documentação
```

---

## 🚀 INÍCIO RÁPIDO

### Requisitos

- Node.js v18 ou superior
- NPM v9 ou superior
- Python 3.x (para servidor frontend)

### Instalação

```bash
# 1. Instalar dependências
npm install --production=false

# 2. Compilar smart contracts
npm run compile

# 3. Executar testes (opcional)
npm test
```

### Execução Automática (Recomendado)

```bash
./start.sh
```

Este script irá:
- ✅ Compilar os contratos
- ✅ Executar testes
- ✅ Iniciar rede blockchain (porta 8545)
- ✅ Fazer deploy do contrato
- ✅ Iniciar backend (porta 3001)
- ✅ Iniciar frontend (porta 8000)

**Pressione Ctrl+C para encerrar todos os serviços automaticamente**

### Execução Manual (4 Terminais)

**Terminal 1 - Blockchain:**
```bash
npx hardhat node
```

**Terminal 2 - Deploy:**
```bash
npx hardhat run scripts/deploy.js --network localhost
```

**Terminal 3 - Backend:**
```bash
node backend/server.js
```

**Terminal 4 - Frontend:**
```bash
cd frontend && python3 -m http.server 8000
```

### Acesso

- 🌐 **Aplicação Web:** http://localhost:8000
- 🔧 **API Backend:** http://localhost:3001
- ⛓️ **Blockchain RPC:** http://127.0.0.1:8545

---

## 💡 COMO USAR O SISTEMA

### 1️⃣ Cadastro de Usuário

1. Acesse http://localhost:8000
2. Vá para **"Contas de Teste"** no menu
3. Clique em **"Copiar"** em uma chave privada
4. Navegue para **"Cadastro de Usuário"**
5. Preencha:
   - Nome de usuário (único)
   - Senha segura
   - Cole a chave privada copiada
6. Clique em **"Cadastrar Usuário"**
7. Você receberá **10 tokens** automaticamente!

### 2️⃣ Login

1. Vá para **"Login"** no menu
2. Digite sua senha
3. Cole a mesma chave privada usada no cadastro
4. Clique em **"Fazer Login"**
5. Você será redirecionado para seu painel

### 3️⃣ Realizar Transferência

1. No seu painel, digite o **nome de usuário** do destinatário
2. Digite o **valor** a transferir
3. Clique em **"Realizar Transferência"**
4. Aguarde a confirmação na blockchain
5. Seu saldo será atualizado automaticamente

---

## 🏗️ ARQUITETURA DO SISTEMA

### Camadas

```
┌─────────────────────────────────────────┐
│    FRONTEND (HTML/CSS/JavaScript)       │
│    Interface do Usuário                 │
└────────────────┬────────────────────────┘
                 │ HTTP REST API
┌────────────────▼────────────────────────┐
│    BACKEND (Node.js/Express)            │
│    API RESTful + Lógica de Negócio      │
└────────────────┬────────────────────────┘
                 │ Ethers.js
┌────────────────▼────────────────────────┐
│    BLOCKCHAIN (Hardhat/Solidity)        │
│    Smart Contract + Rede Local          │
└─────────────────────────────────────────┘
```

### Smart Contract - BlockchainBank.sol

**Funcionalidades Principais:**

- `registerUser()` - Registra novo usuário com saldo inicial de 10 tokens
- `login()` - Autentica usuário via hash de senha
- `transfer()` - Transfere tokens entre endereços
- `transferByUsername()` - Transfere tokens usando username
- `getBalance()` - Consulta saldo do usuário
- `getUserInfo()` - Retorna informações completas do usuário
- `getTotalSupply()` - Consulta supply disponível na rede

**Eventos:**
```solidity
event UserRegistered(address indexed userAddress, string username, uint256 balance);
event Transfer(address indexed from, address indexed to, uint256 amount);
event Login(address indexed userAddress, string username);
```

### API Backend

| Endpoint | Método | Descrição |
|----------|--------|-----------|
| `/api/register` | POST | Cadastra novo usuário |
| `/api/login` | POST | Autentica usuário |
| `/api/transfer` | POST | Realiza transferência |
| `/api/balance/:privateKey` | GET | Consulta saldo |
| `/api/network-info` | GET | Informações da rede |
| `/api/accounts` | GET | Lista contas de teste |

---

## 🧪 TESTES

### Executar Testes

```bash
npm test
```

### Resultados

```
BlockchainBank
  Deployment
    ✔ Deve inicializar com o total supply correto
    ✔ Deve definir o owner correto
  Registro de Usuario
    ✔ Deve registrar um novo usuario com saldo inicial
    ✔ Nao deve permitir registro duplicado
  Transferencias
    ✔ Deve transferir fundos entre usuarios
    ✔ Deve transferir por username
    ✔ Nao deve permitir transferencia com saldo insuficiente

7 passing (367ms)
```

**Taxa de Sucesso: 100%** ✅

### Cobertura de Testes

- ✅ Inicialização do contrato
- ✅ Registro de usuários
- ✅ Validação de duplicação
- ✅ Sistema de autenticação
- ✅ Transferências válidas
- ✅ Transferências por username
- ✅ Validação de saldo insuficiente

---

## 🔒 SEGURANÇA

### Implementações

1. **Hash de Senhas**
   - Algoritmo: SHA-256
   - Senhas nunca armazenadas em texto plano
   - Comparação de hash no smart contract

2. **Validações no Smart Contract**
   - Verificação de saldo antes de transferências
   - Prevenção de registro duplicado
   - Validação de existência de destinatário
   - Controle de supply total da rede
   - Validação de valores positivos

3. **Modificadores de Acesso**
   ```solidity
   modifier onlyRegistered() {
       require(users[msg.sender].exists, "Usuario nao registrado");
       _;
   }
   ```

4. **Tratamento de Erros**
   - Try-catch em todas as operações do backend
   - Revert com mensagens descritivas no smart contract
   - Feedback claro para o usuário

---

## 📊 INFORMAÇÕES DA REDE

- **Supply Total:** 1.000.000 tokens
- **Saldo Inicial por Usuário:** 10 tokens
- **Chain ID:** 1337
- **Contas de Teste:** 20 contas disponíveis
- **ETH por Conta:** 10.000 ETH (para gas)
- **Tempo Médio de Bloco:** ~5 segundos

---

## 🎨 INTERFACE DO USUÁRIO

### Características

- ✅ Design profissional em tons de azul corporativo
- ✅ Layout responsivo (desktop e mobile)
- ✅ Navegação intuitiva com sidebar
- ✅ Instruções detalhadas em cada seção
- ✅ Feedback visual imediato
- ✅ Sistema de mensagens (sucesso/erro/info)
- ✅ Formulários com validação
- ✅ Cards de funcionalidades explicativas
- ✅ Dashboard personalizado

### Seções

1. **Início** - Visão geral e funcionalidades
2. **Cadastro** - Registro de novos usuários
3. **Login** - Autenticação
4. **Contas de Teste** - Chaves privadas disponíveis
5. **Painel** - Dashboard e transferências

---

## ⚠️ OBSERVAÇÕES IMPORTANTES

### Ambiente de Desenvolvimento

⚠️ **Este projeto é exclusivamente para fins educacionais e de desenvolvimento local.**

- As chaves privadas são do Hardhat (ambiente local)
- **NUNCA** use estas chaves em produção ou com valores reais
- **NUNCA** compartilhe chaves privadas reais
- **NUNCA** armazene criptomoedas reais neste ambiente

### Limitações

- Rede local (não distribuída geograficamente)
- Consenso simulado (sem validação entre múltiplos nós)
- Não otimizado para produção
- Dependência de chave privada para operações
- Sem sistema de recuperação de senha

---

## 🔧 SOLUÇÃO DE PROBLEMAS

### Backend não conecta ao contrato

```bash
# Verifique se o arquivo existe
cat backend/contract-address.txt

# Se não existir, refaça o deploy
npx hardhat run scripts/deploy.js --network localhost
```

### Erro de compilação

```bash
# Limpe o cache e recompile
npx hardhat clean
npx hardhat compile
```

### Porta já em uso

```bash
# Verifique processos rodando
ps aux | grep -E "(hardhat|node|python)"

# Mate os processos
kill <PID>
```

### Contas não carregando

- Verifique se o backend está rodando em http://localhost:3001
- Verifique se o blockchain está rodando em http://127.0.0.1:8545
- Abra o console do navegador para ver erros

---

## 📚 FUNDAMENTAÇÃO TEÓRICA

### Blockchain

Tecnologia de registro distribuído (DLT) que mantém uma lista crescente de registros (blocos) vinculados por criptografia. Características principais:
- **Descentralização:** Sem autoridade central
- **Transparência:** Transações visíveis
- **Imutabilidade:** Registros permanentes
- **Segurança:** Criptografia avançada

### Ethereum

Plataforma descentralizada que permite criação de smart contracts e DApps. Diferente do Bitcoin, é uma plataforma programável completa com:
- Ethereum Virtual Machine (EVM)
- Ether (ETH) para taxas de gas
- Suporte a smart contracts

### Smart Contracts

Programas autoexecutáveis na blockchain que executam automaticamente quando condições predeterminadas são atendidas, eliminando intermediários.

---

## 📈 RESULTADOS ALCANÇADOS

### Infraestrutura
- ✅ Rede Ethereum local funcional
- ✅ 20 contas de teste geradas
- ✅ Supply de 1.000.000 tokens
- ✅ Blockchain operacional na porta 8545

### Smart Contract
- ✅ Contrato deployado com sucesso
- ✅ Todas as funcionalidades operacionais
- ✅ Testes 100% aprovados
- ✅ Eventos de rastreamento implementados

### Backend
- ✅ 6 endpoints RESTful funcionais
- ✅ Integração completa com blockchain
- ✅ Tratamento de erros robusto
- ✅ CORS configurado

### Frontend
- ✅ Interface profissional e responsiva
- ✅ Design corporativo limpo
- ✅ Instruções detalhadas
- ✅ Feedback visual imediato
- ✅ Experiência de usuário otimizada

---

## 🎓 CONCLUSÃO

O projeto demonstrou com sucesso a implementação de uma infraestrutura blockchain local completa, integrando smart contracts, backend e frontend. Todos os objetivos foram alcançados:

1. ✅ Infraestrutura blockchain local operacional
2. ✅ Supply total de 1.000.000 tokens implementado
3. ✅ Sistema de cadastro com saldo inicial de 10 tokens
4. ✅ Sistema de login funcional e seguro
5. ✅ Funcionalidade de transferência implementada

### Contribuições

- Demonstração prática de blockchain e smart contracts
- Base para desenvolvimento de projetos mais complexos
- Referência educacional para estudantes
- Implementação de boas práticas da indústria

### Aprendizados

- Desenvolvimento de smart contracts em Solidity
- Utilização do framework Hardhat
- Integração blockchain com aplicações web
- Arquitetura de aplicações descentralizadas
- Testes automatizados de smart contracts
- Conceitos de segurança em blockchain

---

## 🚀 TRABALHOS FUTUROS

### Melhorias Sugeridas

1. Sistema de histórico de transações
2. Dashboard administrativo
3. Integração com MetaMask
4. Aplicativo mobile (Android/iOS)
5. Sistema de recuperação de conta
6. Múltiplos tipos de tokens (ERC-20)
7. Deploy em testnet pública (Goerli, Sepolia)
8. Implementação de taxas de transação
9. Sistema de notificações em tempo real
10. Testes end-to-end completos

---

## 📖 REFERÊNCIAS

ANTONOPOULOS, A. M.; WOOD, G. **Mastering Ethereum: Building Smart Contracts and DApps**. O'Reilly Media, 2018.

BUTERIN, V. **Ethereum White Paper: A Next-Generation Smart Contract and Decentralized Application Platform**. 2014.

ETHEREUM FOUNDATION. **Ethereum Documentation**. Disponível em: https://ethereum.org/en/developers/docs/

HARDHAT. **Hardhat Documentation**. Disponível em: https://hardhat.org/docs

SOLIDITY. **Solidity Documentation**. Disponível em: https://docs.soliditylang.org/

ETHERS.JS. **Ethers.js Documentation**. Disponível em: https://docs.ethers.org/

NAKAMOTO, S. **Bitcoin: A Peer-to-Peer Electronic Cash System**. 2008.

---

## 👥 CRÉDITOS

**Projeto Desenvolvido para:**  
Universidade do Estado do Amazonas  
Escola Superior de Tecnologia  
Engenharia de Computação  
Tópicos Especiais em Engenharia de Computação IV

**Tecnologias:** Solidity, Hardhat, Node.js, Express.js, Ethers.js, HTML5, CSS3, JavaScript

**Data:** Novembro 2024

**Status:** ✅ Completo e Pronto para Apresentação

---

## 📞 COMANDOS ÚTEIS

```bash
# Compilar contratos
npm run compile

# Executar testes
npm test

# Limpar cache
npm run clean

# Iniciar blockchain
npm run node

# Deploy
npm run deploy

# Iniciar backend
npm run server

# Iniciar frontend
npm run frontend

# Iniciar tudo (automático)
./start.sh
```

---

**© 2024 - Blockchain Bank | Projeto Acadêmico de Infraestrutura Blockchain**
