# 📋 Guia de Instalação - BIOBusiness

## 🐧 Instalação no Linux (Ubuntu/Debian)

### Pré-requisitos

1. **Node.js e NPM**
```bash
# Atualizar repositórios
sudo apt update

# Instalar Node.js e NPM
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Verificar instalação
node --version
npm --version
```

2. **Yarn (recomendado)**
```bash
# Instalar Yarn
npm install -g yarn

# Verificar instalação
yarn --version
```

3. **Git**
```bash
sudo apt install git
```

### 🚀 Instalação do Projeto

1. **Clone o repositório**
```bash
git clone https://github.com/seu-usuario/biobusiness.git
cd biobusiness
```

2. **Instalar dependências**
```bash
yarn install
```

3. **Configurar variáveis de ambiente**
```bash
# Criar arquivo .env
touch .env

# Adicionar configurações (opcional para desenvolvimento)
echo "VITE_API_URL=http://localhost:3000" >> .env
```

4. **Iniciar o servidor de desenvolvimento**
```bash
yarn dev
```

5. **Abrir no navegador**
```
http://localhost:5173
```

### 🔐 Contas de Teste

**Administrador:**
- Email: admin@biobusiness.com
- Senha: admin123

**Usuário Regular:**
- Email: usuario@biobusiness.com
- Senha: 123456

### 🏗️ Build para Produção

```bash
# Gerar build otimizado
yarn build

# Visualizar build localmente
yarn preview
```

### 🔧 Scripts Disponíveis

```bash
yarn dev          # Servidor de desenvolvimento
yarn build        # Build para produção
yarn preview      # Preview do build
yarn lint         # Verificar código
```

### 📁 Estrutura do Projeto

```
biobusiness/
├── src/
│   ├── components/      # Componentes reutilizáveis
│   ├── pages/          # Páginas da aplicação
│   ├── contexts/       # Contextos React
│   ├── types/          # Tipos TypeScript
│   └── utils/          # Funções utilitárias
├── public/             # Arquivos estáticos
├── dist/              # Build de produção
└── package.json       # Dependências e scripts
```

### 🐛 Solução de Problemas

**Erro de porta ocupada:**
```bash
# Matar processo na porta 5173
sudo lsof -t -i tcp:5173 | xargs kill -9
```

**Problemas de permissão:**
```bash
# Configurar permissões do NPM
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
export PATH=~/.npm-global/bin:$PATH
```

**Limpar cache:**
```bash
yarn cache clean
rm -rf node_modules
yarn install
```

### 🌐 Deploy

**Netlify:**
1. Conecte seu repositório GitHub
2. Configure: `yarn build` e pasta `dist/`
3. Deploy automático

**Vercel:**
```bash
npm i -g vercel
vercel --prod
```

### 📞 Suporte

Para dúvidas ou problemas:
- Email: contato@biobusiness.com.br
- Issues: GitHub Issues
- Documentação: /docs

---

✅ **Instalação concluída com sucesso!**
Acesse http://localhost:5173 e comece a usar o BIOBusiness.
