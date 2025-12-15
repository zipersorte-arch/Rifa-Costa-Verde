# 📱 Guia Completo - Compilar APK da Plataforma de Rifas

## 🎯 Visão Geral
Este guia contém todas as instruções para compilar o aplicativo Android (APK) da sua plataforma de rifas.

---

## 📋 Pré-requisitos

### 1. Instalar Node.js
- Baixe e instale: https://nodejs.org/ (versão LTS recomendada)
- Verifique a instalação:
```bash
node --version
npm --version
```

### 2. Instalar Java Development Kit (JDK)
- Baixe JDK 17: https://www.oracle.com/java/technologies/javase/jdk17-archive-downloads.html
- Configure a variável de ambiente JAVA_HOME

### 3. Instalar Android Studio
- Baixe: https://developer.android.com/studio
- Durante a instalação, marque:
  - Android SDK
  - Android SDK Platform
  - Android Virtual Device

### 4. Configurar Android SDK
No Android Studio:
1. Abra SDK Manager (Tools > SDK Manager)
2. Instale:
   - Android SDK Platform 33 (ou superior)
   - Android SDK Build-Tools 33.0.0
   - Android SDK Command-line Tools

### 5. Configurar Variáveis de Ambiente

**Windows:**
```
ANDROID_HOME = C:\Users\SeuUsuario\AppData\Local\Android\Sdk
Path += %ANDROID_HOME%\platform-tools
Path += %ANDROID_HOME%\tools
Path += %ANDROID_HOME%\tools\bin
```

**Linux/Mac:**
```bash
export ANDROID_HOME=$HOME/Android/Sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/platform-tools
```

---

## 🚀 Instalação do Projeto

### Passo 1: Copie a pasta do projeto
Extraia a pasta `RifaMaxApp` para seu computador.

### Passo 2: Instalar dependências
```bash
cd RifaMaxApp
npm install
```

### Passo 3: Configurar a URL da API
Edite o arquivo: `src/config/api.js`
```javascript
export const BASE_URL = 'https://sua-plataforma.com.br';
```
**Importante:** Substitua pela URL real da sua plataforma!

---

## 📱 Executar em Modo Desenvolvimento

### Android (recomendado)
1. Conecte um celular Android via USB (ative Depuração USB)
   - OU -
2. Inicie um emulador Android

Execute:
```bash
npx react-native run-android
```

O app será instalado e executado automaticamente.

---

## 📦 Gerar APK de Produção

### Passo 1: Gerar Keystore (apenas primeira vez)
```bash
cd android/app
keytool -genkeypair -v -storetype PKCS12 -keystore rifamax-release.keystore -alias rifamax -keyalg RSA -keysize 2048 -validity 10000
```

Quando solicitado, crie uma senha (anote em local seguro!)

### Passo 2: Configurar assinatura
Edite: `android/gradle.properties`

Adicione:
```properties
MYAPP_RELEASE_STORE_FILE=rifamax-release.keystore
MYAPP_RELEASE_KEY_ALIAS=rifamax
MYAPP_RELEASE_STORE_PASSWORD=SUA_SENHA_AQUI
MYAPP_RELEASE_KEY_PASSWORD=SUA_SENHA_AQUI
```

### Passo 3: Editar build.gradle
Edite: `android/app/build.gradle`

Encontre `android { ... }` e adicione:
```gradle
signingConfigs {
    release {
        if (project.hasProperty('MYAPP_RELEASE_STORE_FILE')) {
            storeFile file(MYAPP_RELEASE_STORE_FILE)
            storePassword MYAPP_RELEASE_STORE_PASSWORD
            keyAlias MYAPP_RELEASE_KEY_ALIAS
            keyPassword MYAPP_RELEASE_KEY_PASSWORD
        }
    }
}

buildTypes {
    release {
        signingConfig signingConfigs.release
        minifyEnabled enableProguardInReleaseBuilds
        proguardFiles getDefaultProguardFile("proguard-android.txt"), "proguard-rules.pro"
    }
}
```

### Passo 4: Gerar o APK
```bash
cd android
./gradlew assembleRelease
```

**Windows:**
```bash
cd android
gradlew assembleRelease
```

### Passo 5: Localizar o APK
O APK estará em:
```
android/app/build/outputs/apk/release/app-release.apk
```

---

## 🎨 Personalização

### Alterar Nome do App
Edite: `android/app/src/main/res/values/strings.xml`
```xml
<string name="app_name">RifaMax</string>
```

### Alterar Ícone
Substitua os arquivos em:
```
android/app/src/main/res/mipmap-*/ic_launcher.png
```

Você pode usar: https://easyappicon.com/ para gerar os ícones

### Alterar Cores
Edite os arquivos de estilo em cada tela (arquivos .js)

---

## 🔧 Resolução de Problemas

### Erro: "SDK location not found"
- Configure a variável ANDROID_HOME corretamente
- OU crie: `android/local.properties`
```
sdk.dir=C:\\Users\\SeuUsuario\\AppData\\Local\\Android\\Sdk
```

### Erro: "Unable to load script"
```bash
npm start -- --reset-cache
```

### Erro de compilação Android
```bash
cd android
./gradlew clean
cd ..
npx react-native run-android
```

### Erro de permissões (Linux/Mac)
```bash
chmod +x android/gradlew
```

---

## 📡 Integração com Sua Plataforma

### Endpoints Necessários
O app espera que sua plataforma tenha os seguintes endpoints:

1. **Autenticação:**
   - POST `/admin/login.php` - Login
   - POST `/pages/register.php` - Cadastro

2. **Campanhas:**
   - GET `/admin/products/get_products.php` - Listar campanhas
   - GET `/admin/products/get_product.php?slug=X` - Detalhes
   - GET `/admin/products/get_available_numbers.php?product_id=X` - Números

3. **Pedidos:**
   - POST `/admin/orders/create_order.php` - Criar pedido
   - GET `/admin/orders/get_user_orders.php` - Listar pedidos

4. **Pagamentos:**
   - POST `/gateway/pix/process.php` - Processar PIX
   - GET `/gateway/check_status.php?order_id=X` - Status

### Formato de Resposta Esperado
```json
{
  "status": "success",
  "data": { ... },
  "msg": "Mensagem opcional"
}
```

---

## 📤 Publicar na Google Play Store

### Passo 1: Criar Conta de Desenvolvedor
- Acesse: https://play.google.com/console
- Taxa única: $25 USD

### Passo 2: Criar novo app
- Preencha as informações
- Configure privacidade e idade
- Adicione screenshots (mínimo 2)

### Passo 3: Upload do APK
- Vá em "Produção > Criar nova versão"
- Faça upload do `app-release.apk`
- Preencha as notas da versão
- Envie para análise

### Passo 4: Aguardar Aprovação
- Análise leva 1-3 dias
- Correções podem ser necessárias

---

## 📊 Recursos Implementados

✅ Tela de Login e Cadastro
✅ Lista de Campanhas (destaque + regulares)
✅ Detalhes da Campanha
✅ Seleção de Números (manual + aleatória)
✅ Carrinho/Checkout
✅ Múltiplas formas de pagamento
✅ Meus Números
✅ Meus Pedidos
✅ Perfil do Usuário
✅ Lista de Ganhadores
✅ Navegação por Tabs
✅ Design Responsivo

---

## 🔐 Segurança

- ✅ AsyncStorage para tokens
- ✅ HTTPS obrigatório
- ✅ Interceptors para autenticação
- ⚠️ Implemente rate limiting no backend
- ⚠️ Valide todas entradas no servidor

---

## 📞 Suporte

Para problemas ou dúvidas:
1. Verifique a documentação do React Native: https://reactnative.dev/
2. Consulte logs: `npx react-native log-android`
3. Limpe cache: `npm start -- --reset-cache`

---

## 📝 Notas Importantes

1. **Teste Extensivamente:** Teste em múltiplos dispositivos antes de publicar
2. **Versioning:** Incremente a versão em `android/app/build.gradle` a cada build
3. **Backup:** Guarde o keystore em local seguro (perder = impossível atualizar app)
4. **Permissions:** Revise permissões em `android/app/src/main/AndroidManifest.xml`
5. **API:** Certifique-se que sua API retorna CORS correto e HTTPS ativo

---

## 🎉 Parabéns!

Seu app está pronto para ser compilado e distribuído!

**Próximos passos sugeridos:**
- [ ] Teste em dispositivos físicos
- [ ] Configure analytics (Google Analytics / Firebase)
- [ ] Implemente notificações push
- [ ] Configure deep linking
- [ ] Otimize performance
- [ ] Prepare versão iOS (se necessário)

---

**Desenvolvido para sua plataforma de rifas** 🎯
Versão 1.0.0 - Dezembro 2024
