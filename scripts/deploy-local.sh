#!/bin/bash

# Script de Deploy Local para teltec-data-site
# Funciona em Mac ARM e faz build multi-platform

set -e

# Cores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Função para logging
log() {
    echo -e "${BLUE}[$(date +'%Y-%m-%d %H:%M:%S')]${NC} $1"
}

error() {
    echo -e "${RED}[ERROR]${NC} $1"
    exit 1
}

success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

# Verificar se as variáveis de ambiente estão definidas
check_env_vars() {
    log "Verificando variáveis de ambiente..."
    
    if [ -z "$ACR_NAME" ]; then
        error "Variável ACR_NAME não está definida. Execute: export ACR_NAME=seu-acr-name"
    fi
    
    if [ -z "$AKS_RESOURCE_GROUP" ]; then
        error "Variável AKS_RESOURCE_GROUP não está definida. Execute: export AKS_RESOURCE_GROUP=seu-resource-group"
    fi
    
    if [ -z "$AKS_CLUSTER_NAME" ]; then
        error "Variável AKS_CLUSTER_NAME não está definida. Execute: export AKS_CLUSTER_NAME=seu-cluster-name"
    fi
    
    success "Todas as variáveis de ambiente estão definidas"
}

# Verificar dependências
check_dependencies() {
    log "Verificando dependências..."
    
    if ! command -v docker &> /dev/null; then
        error "Docker não está instalado"
    fi
    
    if ! command -v az &> /dev/null; then
        error "Azure CLI não está instalado"
    fi
    
    if ! command -v kubectl &> /dev/null; then
        error "kubectl não está instalado"
    fi
    
    if ! command -v kustomize &> /dev/null; then
        warning "kustomize não está instalado, tentando instalar..."
        curl -s "https://raw.githubusercontent.com/kubernetes-sigs/kustomize/master/hack/install_kustomize.sh" | bash
        sudo mv kustomize /usr/local/bin/
        success "kustomize instalado com sucesso"
    fi
    
    success "Todas as dependências estão disponíveis"
}

# Login no Azure e ACR
azure_login() {
    log "Fazendo login no Azure..."
    
    # Verificar se já está logado
    if ! az account show &> /dev/null; then
        az login
    fi
    
    log "Fazendo login no ACR..."
    az acr login --name $ACR_NAME
    
    success "Login realizado com sucesso"
}

# Configurar contexto do AKS
setup_aks_context() {
    log "Configurando contexto do AKS..."
    
    az aks get-credentials --resource-group $AKS_RESOURCE_GROUP --name $AKS_CLUSTER_NAME --overwrite-existing
    
    # Verificar conexão
    if ! kubectl cluster-info &> /dev/null; then
        error "Não foi possível conectar ao cluster AKS"
    fi
    
    success "Contexto do AKS configurado"
}

# Build e push da imagem Docker
build_and_push() {
    log "Iniciando build da imagem Docker..."
    
    # Gerar tag baseada no timestamp e commit hash (se disponível)
    if git rev-parse --git-dir > /dev/null 2>&1; then
        IMAGE_TAG=$(git rev-parse --short HEAD)
    else
        IMAGE_TAG=$(date +%Y%m%d%H%M%S)
    fi
    
    IMAGE_NAME="teltec-data-site"
    FULL_IMAGE_NAME="$ACR_NAME.azurecr.io/$IMAGE_NAME:$IMAGE_TAG"
    LATEST_IMAGE_NAME="$ACR_NAME.azurecr.io/$IMAGE_NAME:latest"
    
    log "Imagem: $FULL_IMAGE_NAME"
    
    # Build multi-platform para compatibilidade
    log "Fazendo build da imagem (multi-platform)..."
    docker buildx create --use --name multibuilder || docker buildx use multibuilder
    
    docker buildx build \
        --platform linux/amd64,linux/arm64 \
        --push \
        -t $FULL_IMAGE_NAME \
        -t $LATEST_IMAGE_NAME \
        .
    
    success "Build e push da imagem concluídos"
    
    # Exportar variável para uso posterior
    export DEPLOY_IMAGE_TAG=$IMAGE_TAG
}

# Atualizar Kustomize e fazer deploy
deploy_kustomize() {
    log "Atualizando configuração do Kustomize..."
    
    # Ir para o diretório do overlay de produção
    cd k8s/overlays/production
    
    # Atualizar a imagem no kustomization
    kustomize edit set image $ACR_NAME.azurecr.io/teltec-data-site=$ACR_NAME.azurecr.io/teltec-data-site:$DEPLOY_IMAGE_TAG
    
    log "Aplicando manifests no Kubernetes..."
    kubectl apply -k .
    
    # Voltar para o diretório raiz
    cd ../../..
    
    success "Deploy realizado com sucesso"
}

# Verificar status do deployment
verify_deployment() {
    log "Verificando status do deployment..."
    
    # Aguardar rollout
    kubectl rollout status deployment/teltec-data-site -n teltec-data-site --timeout=300s
    
    # Mostrar informações do deployment
    echo ""
    log "Pods:"
    kubectl get pods -l app=teltec-data-site -n teltec-data-site
    
    echo ""
    log "Services:"
    kubectl get svc teltec-data-site -n teltec-data-site
    
    echo ""
    log "Ingress:"
    kubectl get ingress teltec-data-site -n teltec-data-site
    
    echo ""
    success "Deployment verificado com sucesso!"
    
    # Obter URL do ingress
    INGRESS_IP=$(kubectl get ingress teltec-data-site -n default -o jsonpath='{.status.loadBalancer.ingress[0].ip}' 2>/dev/null || echo "Pendente")
    if [ "$INGRESS_IP" != "Pendente" ] && [ -n "$INGRESS_IP" ]; then
        success "Aplicação disponível em: https://teltecdata.com.br"
    else
        warning "IP do Ingress ainda está sendo provisionado. Verifique novamente em alguns minutos."
    fi
}

# Função principal
main() {
    echo ""
    log "🚀 Iniciando deploy local do teltec-data-site"
    echo ""
    
    check_env_vars
    check_dependencies
    azure_login
    setup_aks_context
    build_and_push
    deploy_kustomize
    verify_deployment
    
    echo ""
    success "🎉 Deploy concluído com sucesso!"
    log "Tag da imagem deployada: $DEPLOY_IMAGE_TAG"
    echo ""
}

# Verificar se é execução direta do script
if [[ "${BASH_SOURCE[0]}" == "${0}" ]]; then
    # Tratar Ctrl+C
    trap 'echo -e "\n${RED}Deploy cancelado pelo usuário${NC}"; exit 1' INT
    
    main "$@"
fi 