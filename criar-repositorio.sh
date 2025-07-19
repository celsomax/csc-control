#!/bin/bash

echo "🚀 SCRIPT DE PUBLICAÇÃO - CSC CONTROL"
echo "====================================="
echo ""

# Verificar se tem usuário configurado
echo "👤 Verificando configuração Git..."
git config user.name
git config user.email
echo ""

echo "📝 AGORA SIGA ESTES PASSOS:"
echo ""
echo "1. Abra uma nova aba no navegador"
echo "2. Acesse: https://github.com/new"
echo "3. Configure assim:"
echo "   📝 Repository name: csc-control"
echo "   📝 Description: Sistema de Gestão CSC - IFMS Ponta Porã"
echo "   ✅ Public (marcado)"
echo "   ❌ Add a README file (NÃO marcar)"
echo "   ❌ Add .gitignore (NÃO marcar)"
echo "4. Clique 'Create repository'"
echo ""

read -p "✅ Criou o repositório no GitHub? (s/n): " created

if [ "$created" = "s" ] || [ "$created" = "S" ]; then
    echo ""
    read -p "👤 Digite seu usuário do GitHub: " username
    
    echo ""
    echo "🔗 Conectando ao GitHub..."
    
    # Adicionar origin
    git remote remove origin 2>/dev/null || true
    git remote add origin https://github.com/$username/csc-control.git
    
    # Renomear branch para main
    git branch -M main
    
    # Push inicial
    echo "📤 Enviando código para GitHub..."
    git push -u origin main
    
    if [ $? -eq 0 ]; then
        echo ""
        echo "🎉 SUCESSO! Repositório criado!"
        echo ""
        echo "🔗 Seu repositório: https://github.com/$username/csc-control"
        echo ""
        echo "📋 PRÓXIMO PASSO - NETLIFY:"
        echo "1. Acesse: https://netlify.com"
        echo "2. Cadastre-se (gratuito)"
        echo "3. 'New site from Git'"
        echo "4. Conecte GitHub"
        echo "5. Selecione 'csc-control'"
        echo "6. Deploy!"
        echo ""
        echo "🌐 SEU LINK SERÁ: https://csc-control.netlify.app"
    else
        echo "❌ Erro ao enviar. Verifique se o repositório foi criado corretamente."
    fi
else
    echo "📋 Primeiro crie o repositório no GitHub e execute novamente."
fi
