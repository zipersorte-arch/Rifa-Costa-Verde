// src/services/api.service.js
import api from '../config/api';

export const AuthService = {
  // Login
  login: async (email, password) => {
    const response = await api.post('/admin/login.php', {
      username: email,
      password: password,
    });
    return response.data;
  },

  // Registro
  register: async (userData) => {
    const response = await api.post('/pages/register.php', userData);
    return response.data;
  },

  // Recuperar senha
  recoverPassword: async (email) => {
    const response = await api.post('/pages/recover-password.php', {
      email: email,
    });
    return response.data;
  },
};

export const CampaignService = {
  // Listar campanhas ativas
  getActiveCampaigns: async () => {
    const response = await api.get('/admin/products/get_products.php', {
      params: {
        status_display: '1,2',
        featured_draw: '0',
        private_draw: '0',
      },
    });
    return response.data;
  },

  // Listar campanhas em destaque
  getFeaturedCampaigns: async () => {
    const response = await api.get('/admin/products/get_products.php', {
      params: {
        featured_draw: '1',
      },
    });
    return response.data;
  },

  // Obter detalhes da campanha
  getCampaignDetails: async (slug) => {
    const response = await api.get(`/admin/products/get_product.php`, {
      params: { slug: slug },
    });
    return response.data;
  },

  // Obter números disponíveis
  getAvailableNumbers: async (productId) => {
    const response = await api.get('/admin/products/get_available_numbers.php', {
      params: { product_id: productId },
    });
    return response.data;
  },
};

export const OrderService = {
  // Criar pedido
  createOrder: async (orderData) => {
    const response = await api.post('/admin/orders/create_order.php', orderData);
    return response.data;
  },

  // Listar pedidos do usuário
  getUserOrders: async () => {
    const response = await api.get('/admin/orders/get_user_orders.php');
    return response.data;
  },

  // Obter detalhes do pedido
  getOrderDetails: async (orderId) => {
    const response = await api.get('/admin/orders/get_order.php', {
      params: { id: orderId },
    });
    return response.data;
  },
};

export const PaymentService = {
  // Processar pagamento PIX
  processPixPayment: async (orderId) => {
    const response = await api.post('/gateway/pix/process.php', {
      order_id: orderId,
    });
    return response.data;
  },

  // Verificar status do pagamento
  checkPaymentStatus: async (orderId) => {
    const response = await api.get('/gateway/check_status.php', {
      params: { order_id: orderId },
    });
    return response.data;
  },
};

export const UserService = {
  // Obter perfil do usuário
  getUserProfile: async () => {
    const response = await api.get('/admin/user/get_profile.php');
    return response.data;
  },

  // Atualizar perfil
  updateProfile: async (userData) => {
    const response = await api.post('/admin/user/update_profile.php', userData);
    return response.data;
  },

  // Obter meus números
  getMyNumbers: async () => {
    const response = await api.get('/admin/user/get_my_numbers.php');
    return response.data;
  },
};

export const WinnerService = {
  // Listar ganhadores
  getWinners: async () => {
    const response = await api.get('/admin/ranking/get_winners.php');
    return response.data;
  },
};
