# 🚀 Guia de Deploy - CSC Control

Este guia contém instruções passo-a-passo para publicar a aplicação CSC Control na web.

## 📋 Pré-requisitos

- Conta no GitHub
- Código da aplicação em um repositório Git
- Aplicação funcionando localmente

## 🌐 Opção 1: Deploy na Vercel (Recomendado)

### Passo 1: Preparação do Código

1. **Certifique-se que o build está funcionando:**
```bash
npm run build
```

2. **Confirme que todos os arquivos estão commitados:**
```bash
git add .
git commit -m "Preparando para deploy"
git push origin main
```

### Passo 2: Deploy na Vercel

#### Método A: Via Website (Mais Fácil)

1. **Acesse:** https://vercel.com
2. **Cadastre-se** com sua conta GitHub
3. **Clique em "New Project"**
4. **Selecione** seu repositório `csc-control`
5. **Configure as variáveis de ambiente:**
   - `DATABASE_URL`: URL do seu banco PostgreSQL
   - `NEXTAUTH_SECRET`: Uma string secreta qualquer
   - `NEXTAUTH_URL`: https://seu-projeto.vercel.app
6. **Clique em "Deploy"**

#### Método B: Via CLI

```bash
# Instalar Vercel CLI
npm i -g vercel

# Fazer login
vercel login

# Fazer deploy
vercel

# Para production
vercel --prod
```

### Passo 3: Configurar Banco de Dados

#### Opção A: Supabase (Gratuito)
1. Acesse: https://supabase.com
2. Crie um novo projeto
3. Copie a URL de conexão PostgreSQL
4. Adicione nas variáveis de ambiente da Vercel

#### Opção B: Railway
1. Acesse: https://railway.app
2. Crie um banco PostgreSQL
3. Copie a URL de conexão
4. Adicione nas variáveis de ambiente da Vercel

### Passo 4: Executar Migrações

```bash
# No terminal local, com DATABASE_URL de produção
npx prisma migrate deploy
npx prisma generate
```

---

## 🌐 Opção 2: Deploy na Netlify

### Passo 1: Build para Static Export

Edite o `next.config.ts`:

```typescript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true
  }
}

module.exports = nextConfig
```

### Passo 2: Deploy

1. **Acesse:** https://netlify.com
2. **Cadastre-se** e conecte com GitHub
3. **Selecione** seu repositório
4. **Configure:**
   - Build command: `npm run build`
   - Publish directory: `out`
5. **Deploy!**

---

## 🌐 Opção 3: Deploy na Railway

### Passo 1: Configuração

1. **Acesse:** https://railway.app
2. **Cadastre-se** com GitHub
3. **Crie novo projeto** e selecione seu repositório
4. **Adicione banco PostgreSQL** no mesmo projeto

### Passo 2: Variáveis de Ambiente

Railway detecta automaticamente Next.js. Configure:
- `DATABASE_URL`: Conecte com o banco PostgreSQL do Railway
- `NEXTAUTH_SECRET`: String secreta
- `NEXTAUTH_URL`: https://seu-projeto.railway.app

---

## 🌐 Opção 4: Deploy no Digital Ocean

### Passo 1: App Platform

1. **Acesse:** https://cloud.digitalocean.com
2. **Vá para App Platform**
3. **Conecte** seu repositório GitHub
4. **Configure:**
   - Framework: Next.js
   - Build command: `npm run build`
   - Run command: `npm start`

### Passo 2: Banco de Dados

1. **Crie** um Managed Database PostgreSQL
2. **Configure** a variável `DATABASE_URL`

---

## ⚙️ Variáveis de Ambiente para Produção

Independente da plataforma, configure estas variáveis:

```bash
# Banco de Dados
DATABASE_URL="postgresql://user:pass@host:5432/dbname"

# Autenticação
NEXTAUTH_SECRET="sua-chave-secreta-super-forte"
NEXTAUTH_URL="https://seu-dominio.com"

# Aplicação
NODE_ENV="production"
APP_NAME="CSC Control"
```

---

## 🔧 Checklist Pré-Deploy

- [ ] ✅ Aplicação funciona localmente
- [ ] ✅ Build passa sem erros (`npm run build`)
- [ ] ✅ Código está no GitHub
- [ ] ✅ Banco de dados PostgreSQL configurado
- [ ] ✅ Variáveis de ambiente definidas
- [ ] ✅ Migrações do Prisma executadas

---

## 📊 Custos Estimados

### Gratuito (Hobby)
- **Vercel**: Grátis (100GB bandwidth/mês)
- **Netlify**: Grátis (100GB bandwidth/mês)
- **Supabase**: Grátis (500MB database)

### Pago (Produção)
- **Vercel Pro**: $20/mês
- **Railway**: $5-20/mês (com banco)
- **Digital Ocean**: $12-25/mês

---

## 🎯 Recomendação

Para o **CSC Control do IFMS**, recomendo:

1. **Desenvolvimento/Testes**: Vercel + Supabase (Gratuito)
2. **Produção**: Railway ou Digital Ocean (Pago, mais confiável)

---

## 🆘 Problemas Comuns

### Build Falha
```bash
# Limpar cache
rm -rf .next
npm run build
```

### Banco não conecta
- Verifique se DATABASE_URL está correto
- Confirme que o banco aceita conexões externas
- Execute migrações: `npx prisma migrate deploy`

### 404 em rotas
- Para static export, use `trailingSlash: true`
- Para SSR, certifique-se que as rotas estão corretas

---

**🎉 Sua aplicação estará online em poucos minutos!**
