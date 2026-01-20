import { LikeButton } from './components/like-button.js';

async function fetchLikedProducts() {
  try {
    const response = await fetch('/api/likes');
    const result = await response.json();
    
    if (result.success) {
      displayLikedProducts(result.data);
    } else {
      showError('获取已点赞产品失败');
    }
  } catch (error) {
    showError('网络错误，请稍后重试');
    console.error('Error fetching liked products:', error);
  }
}

function displayLikedProducts(products) {
  const container = document.getElementById('liked-products-container');
  
  if (products.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
        </svg>
        <p>您还没有点赞任何产品</p>
        <a href="/" class="cta-button">去浏览产品</a>
      </div>
    `;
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

function showError(message) {
  const container = document.getElementById('liked-products-container');
  container.innerHTML = `<p class="error">${message}</p>`;
}

function viewProduct(productId) {
  console.log('查看产品详情:', productId);
  alert(`产品 ID: ${productId}\n（详情页功能待实现）`);
}

document.addEventListener('DOMContentLoaded', () => {
  fetchLikedProducts();
});
