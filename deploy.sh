#!/bin/bash

echo "🚀 Deploy Script - CSC Control"
echo "================================"

# Verificar se o build funciona
echo "📦 Testando build..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Build falhou! Corrija os erros antes de fazer deploy."
    exit 1
fi

echo "✅ Build bem-sucedido!"

# Verificar Git
echo "📋 Verificando Git..."
git status

# Perguntar se quer fazer commit
echo ""
read -p "🤔 Deseja fazer commit das alterações? (y/n): " commit_choice

if [ "$commit_choice" = "y" ] || [ "$commit_choice" = "Y" ]; then
    read -p "📝 Digite a mensagem do commit: " commit_msg
    git add .
    git commit -m "$commit_msg"
    echo "✅ Commit realizado!"
fi

echo ""
echo "🌐 Opções de Deploy:"
echo "1. Vercel (Recomendado para Next.js)"
echo "2. Netlify (Static sites)"
echo "3. Railway (Full-stack com banco)"
echo "4. Manual - mostrar instruções"
echo ""

read -p "👆 Escolha uma opção (1-4): " deploy_choice

case $deploy_choice in
    1)
        echo "🔵 Deploy na Vercel:"
        echo ""
        echo "1. Acesse: https://vercel.com"
        echo "2. Conecte com GitHub"
        echo "3. Selecione este repositório"
        echo "4. Configure variáveis de ambiente:"
        echo "   - DATABASE_URL"
        echo "   - NEXTAUTH_SECRET"
        echo "   - NEXTAUTH_URL"
        echo "5. Clique em Deploy!"
        echo ""
        echo "📋 Ou use a CLI:"
        echo "   npx vercel"
        ;;
    2)
        echo "🟢 Deploy na Netlify:"
        echo ""
        echo "1. Acesse: https://netlify.com"
        echo "2. Conecte com GitHub"
        echo "3. Selecione este repositório"
        echo "4. Configure:"
        echo "   - Build: npm run build"
        echo "   - Publish: out"
        echo "5. Deploy!"
        ;;
    3)
        echo "🟣 Deploy na Railway:"
        echo ""
        echo "1. Acesse: https://railway.app"
        echo "2. Conecte com GitHub"
        echo "3. Selecione este repositório"
        echo "4. Adicione PostgreSQL database"
        echo "5. Configure variáveis de ambiente"
        echo "6. Deploy automático!"
        ;;
    4)
        echo "📖 Instruções detalhadas em:"
        echo "   - DEPLOY-GUIDE.md"
        echo "   - README-CSC.md"
        ;;
    *)
        echo "❌ Opção inválida!"
        ;;
esac

echo ""
echo "📚 Documentação completa: DEPLOY-GUIDE.md"
echo "🎉 Boa sorte com o deploy!"
