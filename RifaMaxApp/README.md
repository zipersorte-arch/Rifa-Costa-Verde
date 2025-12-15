# 📱 RifaMax - Aplicativo Android para Plataforma de Rifas

![React Native](https://img.shields.io/badge/React_Native-0.73-blue)
![Android](https://img.shields.io/badge/Android-21%2B-green)
![License](https://img.shields.io/badge/License-Proprietário-red)

## 📖 Descrição

Aplicativo Android nativo desenvolvido em React Native para a plataforma de rifas online. Permite que usuários participem de campanhas, selecionem números da sorte, realizem pagamentos e acompanhem seus pedidos.

## ✨ Funcionalidades

### 👤 Autenticação
- Login com email/CPF e senha
- Cadastro de novos usuários
- Recuperação de senha
- Persistência de sessão

### 🎯 Campanhas
- Visualização de campanhas em destaque
- Lista completa de campanhas ativas
- Detalhes da campanha com imagens
- Progresso de vendas em tempo real
- Filtros e categorias

### 🔢 Seleção de Números
- Seleção manual de números
- Seleção aleatória (5, 10, 20 números)
- Visualização de números disponíveis/vendidos
- Limite mínimo e máximo de compra
- Preview em tempo real

### 💳 Pagamentos
- Integração PIX
- Cartão de crédito
- QR Code dinâmico
- Verificação de status em tempo real
- Histórico de transações

### 📊 Área do Usuário
- Meus números da sorte
- Histórico de pedidos
- Perfil e configurações
- Notificações de sorteios
- Compartilhamento social

### 🏆 Ganhadores
- Lista de últimos ganhadores
- Histórico de sorteios
- Transparência total

## 🛠️ Tecnologias Utilizadas

- **React Native** 0.73 - Framework principal
- **React Navigation** - Navegação entre telas
- **Axios** - Requisições HTTP
- **AsyncStorage** - Armazenamento local
- **React Native Vector Icons** - Ícones
- **React Native Linear Gradient** - Gradientes
- **React Native Fast Image** - Otimização de imagens

## 📁 Estrutura do Projeto

```
RifaMaxApp/
├── android/                 # Código nativo Android
├── ios/                     # Código nativo iOS (futuro)
├── src/
│   ├── config/             # Configurações
│   │   └── api.js          # Configuração da API
│   ├── services/           # Serviços
│   │   └── api.service.js  # Chamadas à API
│   └── screens/            # Telas do app
│       ├── SplashScreen.js
│       ├── LoginScreen.js
│       ├── RegisterScreen.js
│       ├── HomeScreen.js
│       ├── CampaignDetailsScreen.js
│       ├── CheckoutScreen.js
│       ├── PaymentScreen.js
│       ├── MyNumbersScreen.js
│       ├── OrdersScreen.js
│       ├── ProfileScreen.js
│       └── WinnersScreen.js
├── App.js                  # Componente principal
├── package.json           # Dependências
└── GUIA_COMPILACAO.md    # Guia de compilação

```

## 🚀 Início Rápido

### Pré-requisitos
- Node.js 18+
- JDK 17
- Android Studio
- Android SDK (API 33)

### Instalação

1. **Clone/Extraia o projeto**
```bash
cd RifaMaxApp
```

2. **Instale as dependências**
```bash
npm install
```

3. **Configure a URL da API**
Edite `src/config/api.js`:
```javascript
export const BASE_URL = 'https://sua-plataforma.com.br';
```

4. **Execute o app**
```bash
npx react-native run-android
```

### Gerar APK

```bash
cd android
./gradlew assembleRelease
```

O APK estará em: `android/app/build/outputs/apk/release/app-release.apk`

**📖 Para instruções completas, veja: [GUIA_COMPILACAO.md](./GUIA_COMPILACAO.md)**

## 🔌 Integração com Backend

### Endpoints Esperados

O app se comunica com os seguintes endpoints:

#### Autenticação
- `POST /admin/login.php` - Login
- `POST /pages/register.php` - Registro
- `POST /pages/recover-password.php` - Recuperar senha

#### Campanhas
- `GET /admin/products/get_products.php` - Listar campanhas
- `GET /admin/products/get_product.php?slug={slug}` - Detalhes
- `GET /admin/products/get_available_numbers.php?product_id={id}` - Números

#### Pedidos
- `POST /admin/orders/create_order.php` - Criar pedido
- `GET /admin/orders/get_user_orders.php` - Meus pedidos
- `GET /admin/orders/get_order.php?id={id}` - Detalhes do pedido

#### Pagamentos
- `POST /gateway/pix/process.php` - Processar PIX
- `GET /gateway/check_status.php?order_id={id}` - Status

#### Usuário
- `GET /admin/user/get_profile.php` - Perfil
- `POST /admin/user/update_profile.php` - Atualizar perfil
- `GET /admin/user/get_my_numbers.php` - Meus números

#### Ganhadores
- `GET /admin/ranking/get_winners.php` - Lista de ganhadores

### Formato de Resposta

```json
{
  "status": "success",
  "data": { },
  "msg": "Mensagem opcional"
}
```

## 🎨 Personalização

### Cores Principais
- Primária: `#FF3366` (Rosa/Vermelho)
- Secundária: `#667eea` (Azul/Roxo)
- Sucesso: `#10B981` (Verde)
- Fundo: `#F5F5F5` (Cinza claro)

### Alterar Cores
Edite os StyleSheet em cada arquivo de tela.

### Alterar Ícone
Substitua os arquivos em:
`android/app/src/main/res/mipmap-*/ic_launcher.png`

### Alterar Nome
Edite `android/app/src/main/res/values/strings.xml`

## 🐛 Troubleshooting

### Metro Bundler não inicia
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

### Erro de permissão (Linux/Mac)
```bash
chmod +x android/gradlew
```

## 📊 Performance

- **Tamanho do APK:** ~25MB
- **Tempo de inicialização:** <2s
- **Suporte:** Android 5.0+ (API 21+)

## 🔐 Segurança

- ✅ Comunicação HTTPS obrigatória
- ✅ Tokens de autenticação
- ✅ Validação de entrada
- ✅ Armazenamento seguro (AsyncStorage)
- ⚠️ Implemente rate limiting no backend
- ⚠️ Configure CORS adequadamente

## 📱 Capturas de Tela

*(Adicione screenshots do app aqui)*

## 🤝 Contribuindo

Este é um projeto proprietário. Modificações devem ser autorizadas.

## 📄 Licença

Proprietário - Todos os direitos reservados

## 👨‍💻 Desenvolvimento

Desenvolvido especificamente para integração com a plataforma de rifas PHP existente.

## 📞 Suporte

Para dúvidas técnicas:
1. Consulte [GUIA_COMPILACAO.md](./GUIA_COMPILACAO.md)
2. Verifique a [documentação do React Native](https://reactnative.dev/)
3. Revise os logs: `npx react-native log-android`

---

**Versão:** 1.0.0  
**Última atualização:** Dezembro 2024  
**Plataforma compatível:** Android 5.0+

🎯 **RifaMax** - Transformando sonhos em realidade!
