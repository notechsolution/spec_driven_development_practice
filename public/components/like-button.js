class LikeButton {
  constructor(productId, container) {
    this.productId = productId;
    this.container = container;
    this.isLiked = false;
    this.isLoading = false;
    this.render();
    this.loadLikeStatus();
  }

  async loadLikeStatus() {
    try {
      const response = await fetch(`/api/products/${this.productId}/like/status`);
      const result = await response.json();
      
      if (result.success) {
        this.isLiked = result.data.liked;
        this.updateButtonState();
      }
    } catch (error) {
      console.error('Error loading like status:', error);
    }
  }

  async toggleLike() {
    if (this.isLoading) return;
    
    this.isLoading = true;
    this.updateButtonState();

    const previousState = this.isLiked;

    try {
      this.isLiked = !this.isLiked;
      this.updateButtonState();

      const response = await fetch(`/api/products/${this.productId}/like`, {
        method: this.isLiked ? 'POST' : 'DELETE'
      });

      if (!response.ok) {
        throw new Error('Failed to update like status');
      }

      this.updateButtonState();
    } catch (error) {
      console.error('Error toggling like:', error);
      this.isLiked = previousState;
      this.updateButtonState();
      alert('操作失败，请稍后重试');
    } finally {
      this.isLoading = false;
      this.updateButtonState();
    }
  }

  updateButtonState() {
    const button = this.container.querySelector('.like-button');
    if (!button) return;

    button.classList.toggle('liked', this.isLiked);
    button.classList.toggle('loading', this.isLoading);
    button.setAttribute('aria-pressed', this.isLiked);
    button.setAttribute('aria-label', this.isLiked ? '取消点赞' : '点赞');
  }

  render() {
    this.container.innerHTML = `
      <button 
        class="like-button" 
        aria-label="点赞"
        aria-pressed="false"
        tabindex="0"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
        </svg>
      </button>
    `;

    const button = this.container.querySelector('.like-button');
    button.addEventListener('click', () => this.toggleLike());
  }
}

export { LikeButton };
