# Scripts de Deploy

Este diretório contém scripts para facilitar o deploy local da aplicação.

## Deploy Local

O script `deploy-local.sh` automatiza todo o processo de build, push para ACR e deploy no AKS.

### Pré-requisitos

- Docker Desktop instalado e rodando
- Azure CLI instalado (`brew install azure-cli`)
- kubectl instalado (`brew install kubectl`)
- Acesso ao Azure Container Registry e AKS cluster

### Configuração

1. **Configure as variáveis de ambiente:**
   ```bash
   cp scripts/env-example.sh scripts/env.sh
   ```

2. **Edite o arquivo `scripts/env.sh` com seus valores:**
   ```bash
   nano scripts/env.sh
   ```

3. **Carregue as variáveis de ambiente:**
   ```bash
   source scripts/env.sh
   ```

### Uso

Execute o script de deploy:
```bash
./scripts/deploy-local.sh
```

### O que o script faz

1. **Verificações:** Valida variáveis de ambiente e dependências
2. **Login:** Autentica no Azure e ACR
3. **Contexto AKS:** Configura kubectl para o cluster correto
4. **Build:** Constrói imagem Docker multi-platform (ARM64/AMD64)
5. **Push:** Envia imagem para o ACR
6. **Deploy:** Aplica manifests Kubernetes usando Kustomize
7. **Verificação:** Confirma que o deployment foi bem-sucedido

### Features do Script

- ✅ **Multi-platform:** Build para ARM64 e AMD64
- ✅ **Smart Tagging:** Usa git commit hash ou timestamp
- ✅ **Verificações:** Valida todas as dependências
- ✅ **Logging:** Output colorido e informativo
- ✅ **Rollback Safety:** Para em caso de erro
- ✅ **Status Check:** Verifica saúde do deployment

### Troubleshooting

**Erro de login no Azure:**
```bash
az login
```

**Erro de conexão com AKS:**
```bash
az aks get-credentials --resource-group $AKS_RESOURCE_GROUP --name $AKS_CLUSTER_NAME
```

**Erro de permissão no ACR:**
```bash
az acr login --name $ACR_NAME
```

**Verificar logs dos pods:**
```bash
kubectl logs -l app=teltec-data-site -n teltec-data-site --tail=100
```

### Variáveis de Ambiente Necessárias

| Variável | Descrição | Exemplo |
|----------|-----------|---------|
| `ACR_NAME` | Nome do Azure Container Registry | `teltecacr` |
| `AKS_RESOURCE_GROUP` | Resource Group do AKS | `teltec-rg` |
| `AKS_CLUSTER_NAME` | Nome do cluster AKS | `teltec-aks` |

### Exemplo de Uso Completo

```bash
# 1. Configure as variáveis
cp scripts/env-example.sh scripts/env.sh
nano scripts/env.sh

# 2. Carregue as variáveis
source scripts/env.sh

# 3. Execute o deploy
./scripts/deploy-local.sh
```

### Build Apenas Local

Se quiser apenas fazer build e push sem deploy:
```bash
# Edite o script e comente as linhas do deploy
# Ou use docker diretamente:
docker buildx build --platform linux/amd64,linux/arm64 --push -t $ACR_NAME.azurecr.io/teltec-data-site:latest .
``` 