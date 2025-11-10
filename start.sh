#!/bin/bash

# Script de inicialização automatizada do Projeto Blockchain
# Universidade do Estado do Amazonas - Engenharia de Computação

echo "=========================================="
echo "  BLOCKCHAIN BANK - SISTEMA DE STARTUP"
echo "=========================================="
echo ""

# Cores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Função para imprimir mensagens coloridas
print_info() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[AVISO]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERRO]${NC} $1"
}

# Verificar se Node.js está instalado
if ! command -v node &> /dev/null; then
    print_error "Node.js não encontrado. Por favor, instale Node.js v18 ou superior."
    exit 1
fi

print_info "Node.js $(node -v) detectado"

# Verificar se as dependências estão instaladas
if [ ! -d "node_modules" ]; then
    print_info "Instalando dependências..."
    npm install --production=false
    if [ $? -ne 0 ]; then
        print_error "Falha ao instalar dependências"
        exit 1
    fi
fi

# Compilar contratos
print_info "Compilando smart contracts..."
HARDHAT_TELEMETRY_DISABLED=1 npx hardhat compile
if [ $? -ne 0 ]; then
    print_error "Falha ao compilar contratos"
    exit 1
fi

# Executar testes
print_info "Executando testes..."
HARDHAT_TELEMETRY_DISABLED=1 npx hardhat test
if [ $? -ne 0 ]; then
    print_warning "Alguns testes falharam, mas continuando..."
fi

echo ""
echo "=========================================="
echo "  INICIANDO INFRAESTRUTURA BLOCKCHAIN"
echo "=========================================="
echo ""

# Criar diretório para PIDs
mkdir -p .runtime

# Função para limpar processos ao sair
cleanup() {
    echo ""
    print_info "Encerrando todos os processos..."
    
    if [ -f .runtime/blockchain.pid ]; then
        kill $(cat .runtime/blockchain.pid) 2>/dev/null
        rm .runtime/blockchain.pid
    fi
    
    if [ -f .runtime/backend.pid ]; then
        kill $(cat .runtime/backend.pid) 2>/dev/null
        rm .runtime/backend.pid
    fi
    
    if [ -f .runtime/frontend.pid ]; then
        kill $(cat .runtime/frontend.pid) 2>/dev/null
        rm .runtime/frontend.pid
    fi
    
    print_info "Todos os processos foram encerrados"
    exit 0
}

trap cleanup SIGINT SIGTERM

# Iniciar rede blockchain
print_info "Iniciando rede blockchain local (porta 8545)..."
HARDHAT_TELEMETRY_DISABLED=1 npx hardhat node > logs/blockchain.log 2>&1 &
BLOCKCHAIN_PID=$!
echo $BLOCKCHAIN_PID > .runtime/blockchain.pid
print_info "Blockchain iniciado (PID: $BLOCKCHAIN_PID)"

# Aguardar blockchain inicializar
print_info "Aguardando blockchain inicializar..."
sleep 5

# Deploy do contrato
print_info "Fazendo deploy do smart contract..."
HARDHAT_TELEMETRY_DISABLED=1 npx hardhat run scripts/deploy.js --network localhost > logs/deploy.log 2>&1
if [ $? -eq 0 ]; then
    print_info "Smart contract deployado com sucesso!"
else
    print_error "Falha no deploy do smart contract"
    cleanup
    exit 1
fi

# Aguardar um pouco mais
sleep 2

# Verificar se o arquivo de endereço do contrato existe
if [ ! -f backend/contract-address.txt ]; then
    print_error "Arquivo de endereço do contrato não encontrado"
    cleanup
    exit 1
fi

CONTRACT_ADDRESS=$(cat backend/contract-address.txt)
print_info "Contrato deployado em: $CONTRACT_ADDRESS"

# Iniciar backend
print_info "Iniciando servidor backend (porta 3001)..."
node backend/server.js > logs/backend.log 2>&1 &
BACKEND_PID=$!
echo $BACKEND_PID > .runtime/backend.pid
print_info "Backend iniciado (PID: $BACKEND_PID)"

# Aguardar backend inicializar
sleep 3

# Iniciar frontend
print_info "Iniciando servidor frontend (porta 8000)..."
cd frontend
python3 -m http.server 8000 > ../logs/frontend.log 2>&1 &
FRONTEND_PID=$!
cd ..
echo $FRONTEND_PID > .runtime/frontend.pid
print_info "Frontend iniciado (PID: $FRONTEND_PID)"

echo ""
echo "=========================================="
echo "  ✅ SISTEMA INICIADO COM SUCESSO!"
echo "=========================================="
echo ""
echo "📊 Informações do Sistema:"
echo "  • Blockchain RPC: http://127.0.0.1:8545"
echo "  • Chain ID: 1337"
echo "  • Backend API: http://localhost:3001"
echo "  • Frontend Web: http://localhost:8000"
echo "  • Contrato: $CONTRACT_ADDRESS"
echo ""
echo "📝 Logs disponíveis em:"
echo "  • Blockchain: logs/blockchain.log"
echo "  • Backend: logs/backend.log"
echo "  • Frontend: logs/frontend.log"
echo ""
echo "🔑 Acesse http://localhost:8000 para usar a aplicação"
echo ""
echo "Para encerrar o sistema, pressione Ctrl+C"
echo "=========================================="
echo ""

# Manter script rodando
while true; do
    sleep 1
    
    # Verificar se os processos ainda estão rodando
    if [ ! -z "$BLOCKCHAIN_PID" ] && ! kill -0 $BLOCKCHAIN_PID 2>/dev/null; then
        print_error "Blockchain parou inesperadamente"
        cleanup
        exit 1
    fi
    
    if [ ! -z "$BACKEND_PID" ] && ! kill -0 $BACKEND_PID 2>/dev/null; then
        print_error "Backend parou inesperadamente"
        cleanup
        exit 1
    fi
    
    if [ ! -z "$FRONTEND_PID" ] && ! kill -0 $FRONTEND_PID 2>/dev/null; then
        print_error "Frontend parou inesperadamente"
        cleanup
        exit 1
    fi
done
