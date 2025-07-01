#!/bin/bash

# Arquivo de exemplo das variáveis de ambiente para deploy local
# Copie este arquivo para env.sh e configure com seus valores:
# cp scripts/env-example.sh scripts/env.sh

# Nome do Azure Container Registry (sem .azurecr.io)
export ACR_NAME="acrteltec"

# Resource Group onde está o AKS
export AKS_RESOURCE_GROUP="teltecinfra"

# Nome do cluster AKS
export AKS_CLUSTER_NAME="AKS-TI"

# Para usar:
# 1. Configure os valores acima
# 2. Execute: source scripts/env.sh
# 3. Execute: ./scripts/deploy-local.sh 