#!/bin/bash

echo "🎯 RifaMax - Script de Compilação do APK"
echo "========================================"
echo ""

# Verificar se está no diretório correto
if [ ! -f "package.json" ]; then
    echo "❌ Erro: Execute este script na pasta raiz do projeto (RifaMaxApp)"
    exit 1
fi

echo "📦 Instalando dependências..."
npm install

echo ""
echo "🧹 Limpando build anterior..."
cd android
./gradlew clean

echo ""
echo "🔨 Compilando APK..."
./gradlew assembleRelease

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ APK compilado com sucesso!"
    echo ""
    echo "📍 Localização do APK:"
    echo "   android/app/build/outputs/apk/release/app-release.apk"
    echo ""
    echo "📊 Informações:"
    ls -lh app/build/outputs/apk/release/app-release.apk
    echo ""
    echo "🎉 Pronto para distribuir!"
else
    echo ""
    echo "❌ Erro na compilação. Verifique os logs acima."
    exit 1
fi
