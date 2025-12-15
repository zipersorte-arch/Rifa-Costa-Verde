# 📡 Requisitos da API - Plataforma de Rifas

## Visão Geral
Este documento descreve os endpoints que precisam estar disponíveis na sua plataforma PHP para o aplicativo Android funcionar corretamente.

## 🔐 Autenticação

Todos os endpoints protegidos devem aceitar token no header:
```
Authorization: Bearer {token}
```

---

## Endpoints Necessários

### 1. Login
**POST** `/admin/login.php`

**Request:**
```json
{
  "username": "usuario@email.com",
  "password": "senha123"
}
```

**Response (Sucesso):**
```json
{
  "status": "success",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "name": "João Silva",
    "email": "usuario@email.com",
    "phone": "11999999999"
  }
}
```

**Response (Erro):**
```json
{
  "status": "failed",
  "msg": "Credenciais inválidas"
}
```

---

### 2. Registro
**POST** `/pages/register.php`

**Request:**
```json
{
  "name": "João Silva",
  "email": "usuario@email.com",
  "phone": "11999999999",
  "password": "senha123"
}
```

**Response:**
```json
{
  "status": "success",
  "msg": "Cadastro realizado com sucesso"
}
```

---

### 3. Listar Campanhas Ativas
**GET** `/admin/products/get_products.php?status_display=1,2&private_draw=0`

**Response:**
```json
{
  "status": "success",
  "data": [
    {
      "id": 1,
      "name": "iPhone 15 Pro Max",
      "slug": "iphone-15-pro-max",
      "subtitle": "Participe e concorra!",
      "description": "Descrição completa...",
      "image_path": "https://exemplo.com/uploads/iphone.jpg",
      "price": "5.00",
      "qty_numbers": 1000,
      "paid_numbers": 673,
      "pending_numbers": 50,
      "min_purchase": 1,
      "max_purchase": 100,
      "status_display": "1",
      "featured_draw": "0",
      "date_of_draw": "2024-12-25"
    }
  ]
}
```

---

### 4. Listar Campanhas em Destaque
**GET** `/admin/products/get_products.php?featured_draw=1`

**Response:** (mesmo formato do endpoint 3)

---

### 5. Detalhes da Campanha
**GET** `/admin/products/get_product.php?slug=iphone-15-pro-max`

**Response:**
```json
{
  "status": "success",
  "data": {
    "id": 1,
    "name": "iPhone 15 Pro Max",
    "slug": "iphone-15-pro-max",
    "description": "Descrição completa...",
    "image_path": "https://exemplo.com/uploads/iphone.jpg",
    "price": "5.00",
    "qty_numbers": 1000,
    "paid_numbers": 673,
    "min_purchase": 1,
    "max_purchase": 100,
    "enable_discount": "1",
    "discount_qty": "[5,10,20]",
    "discount_amount": "[\"2.00\",\"3.00\",\"4.00\"]"
  }
}
```

---

### 6. Números Disponíveis
**GET** `/admin/products/get_available_numbers.php?product_id=1`

**Response:**
```json
{
  "status": "success",
  "data": [
    {
      "number": 1,
      "status": "available"
    },
    {
      "number": 2,
      "status": "sold"
    },
    {
      "number": 3,
      "status": "available"
    }
  ]
}
```

---

### 7. Criar Pedido
**POST** `/admin/orders/create_order.php`

**Headers:**
```
Authorization: Bearer {token}
```

**Request:**
```json
{
  "product_id": 1,
  "numbers": [1, 5, 10, 23, 45],
  "quantity": 5,
  "total_price": 25.00
}
```

**Response:**
```json
{
  "status": "success",
  "data": {
    "order_id": 123,
    "reference": "ORD123456",
    "total": 25.00,
    "status": "pending"
  },
  "msg": "Pedido criado com sucesso"
}
```

---

### 8. Meus Pedidos
**GET** `/admin/orders/get_user_orders.php`

**Headers:**
```
Authorization: Bearer {token}
```

**Response:**
```json
{
  "status": "success",
  "data": [
    {
      "id": 123,
      "reference": "ORD123456",
      "product_name": "iPhone 15 Pro Max",
      "quantity": 5,
      "total": 25.00,
      "status": "paid",
      "created_at": "2024-12-15 10:30:00",
      "numbers": [1, 5, 10, 23, 45]
    }
  ]
}
```

---

### 9. Processar Pagamento PIX
**POST** `/gateway/pix/process.php`

**Headers:**
```
Authorization: Bearer {token}
```

**Request:**
```json
{
  "order_id": 123
}
```

**Response:**
```json
{
  "status": "success",
  "data": {
    "qr_code": "00020126580014BR.GOV.BCB.PIX...",
    "qr_code_image": "data:image/png;base64,iVBORw0KGgo...",
    "pix_key": "pagamento@exemplo.com",
    "amount": 25.00,
    "expiration": "2024-12-15 11:30:00"
  }
}
```

---

### 10. Verificar Status do Pagamento
**GET** `/gateway/check_status.php?order_id=123`

**Headers:**
```
Authorization: Bearer {token}
```

**Response:**
```json
{
  "status": "success",
  "data": {
    "order_id": 123,
    "payment_status": "paid",
    "paid_at": "2024-12-15 10:35:00"
  }
}
```

Status possíveis: `pending`, `paid`, `cancelled`, `expired`

---

### 11. Meus Números
**GET** `/admin/user/get_my_numbers.php`

**Headers:**
```
Authorization: Bearer {token}
```

**Response:**
```json
{
  "status": "success",
  "data": [
    {
      "product_id": 1,
      "product_name": "iPhone 15 Pro Max",
      "product_image": "https://exemplo.com/uploads/iphone.jpg",
      "numbers": [1, 5, 10, 23, 45],
      "status": "active",
      "draw_date": "2024-12-25"
    }
  ]
}
```

---

### 12. Perfil do Usuário
**GET** `/admin/user/get_profile.php`

**Headers:**
```
Authorization: Bearer {token}
```

**Response:**
```json
{
  "status": "success",
  "data": {
    "id": 1,
    "name": "João Silva",
    "email": "usuario@email.com",
    "phone": "11999999999",
    "cpf": "12345678900",
    "created_at": "2024-01-15"
  }
}
```

---

### 13. Lista de Ganhadores
**GET** `/admin/ranking/get_winners.php`

**Response:**
```json
{
  "status": "success",
  "data": [
    {
      "id": 1,
      "user_name": "Maria S.",
      "product_name": "iPhone 15 Pro",
      "prize_value": "5000.00",
      "draw_date": "2024-12-15",
      "winning_number": 1234
    }
  ]
}
```

---

## 🔒 Segurança

### Headers Obrigatórios (CORS)
```
Access-Control-Allow-Origin: *
Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS
Access-Control-Allow-Headers: Content-Type, Authorization
```

### Token JWT
- Gere tokens JWT com expiração de 30 dias
- Valide o token em todos os endpoints protegidos
- Retorne 401 Unauthorized se token inválido/expirado

### HTTPS
- **OBRIGATÓRIO:** Todos os endpoints devem usar HTTPS
- Certificado SSL válido

---

## 📝 Notas de Implementação

1. **Formatação de valores:** Sempre retorne valores monetários como string com 2 casas decimais
2. **Datas:** Formato `YYYY-MM-DD HH:MM:SS`
3. **Imagens:** URLs absolutas com HTTPS
4. **Paginação:** Implemente se necessário (opcional)
5. **Rate Limiting:** Recomendado para evitar abuso

---

## ✅ Checklist de Implementação

- [ ] Endpoint de login funcionando
- [ ] Endpoint de registro funcionando
- [ ] Listagem de campanhas retorna dados corretos
- [ ] Números disponíveis atualizados em tempo real
- [ ] Criação de pedidos registra no banco
- [ ] Integração PIX gerando QR Code
- [ ] Verificação de status do pagamento
- [ ] HTTPS configurado
- [ ] CORS habilitado
- [ ] Tokens JWT implementados

---

## 🧪 Testando

Use ferramentas como Postman ou Insomnia para testar cada endpoint antes de conectar ao app.

**Exemplo de teste com curl:**
```bash
curl -X POST https://sua-plataforma.com.br/admin/login.php \
  -H "Content-Type: application/json" \
  -d '{"username":"teste@email.com","password":"senha123"}'
```

---

Qualquer dúvida na implementação, consulte os arquivos:
- `src/services/api.service.js` - Chamadas do app
- `src/config/api.js` - Configuração da API
