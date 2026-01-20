import { LikeButton } from './components/like-button.js';

// API 基础 URL
const API_BASE_URL = '/api';

// 获取所有产品
async function fetchProducts() {
  try {
    const response = await fetch(`${API_BASE_URL}/products`);
    const result = await response.json();
    
    if (result.success) {
      displayProducts(result.data);
    } else {
      showError('获取产品失败');
    }
  } catch (error) {
    showError('网络错误，请稍后重试');
    console.error('Error fetching products:', error);
  }
}

// 显示产品列表
function displayProducts(products) {
  const container = document.getElementById('products-container');
  
  if (products.length === 0) {
    container.innerHTML = '<p class="error">暂无产品</p>';
    return;
  }
  
  container.innerHTML = products.map(product => `
    <div class="product-card" onclick="viewProduct(${product.id})">
      <div class="product-image">
        <img src="${product.image_url}" alt="${product.name}" />
      </div>
      <div class="product-info">
        <div class="product-category">${product.category}</div>
        <h2 class="product-name">${product.name}</h2>
        <p class="product-description">${product.description}</p>
        <div class="product-price">¥${product.price.toFixed(2)}</div>
        <div class="like-button-container" data-product-id="${product.id}"></div>
      </div>
    </div>
  `).join('');

  products.forEach(product => {
    const likeContainer = container.querySelector(`[data-product-id="${product.id}"]`);
    if (likeContainer) {
      new LikeButton(product.id, likeContainer);
    }
  });
}

// 显示错误信息
function showError(message) {
  const container = document.getElementById('products-container');
  container.innerHTML = `<p class="error">${message}</p>`;
}

// 查看产品详情
function viewProduct(productId) {
  console.log('查看产品详情:', productId);
  // 未来可以实现跳转到产品详情页
  alert(`产品 ID: ${productId}\n（详情页功能待实现）`);
}

// 页面加载完成后获取产品列表
document.addEventListener('DOMContentLoaded', () => {
  fetchProducts();
});

