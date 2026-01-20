import { test, expect } from '@playwright/test';

test.describe('用户故事1 - Like a Product', () => {
  test.beforeEach(async ({ page, request }) => {
    await request.delete('/api/likes');
    await page.goto('http://localhost:3000');
    await page.waitForLoadState('networkidle');
  });

  test('AC1: 点击点赞按钮后，按钮状态立即变为已点赞，并且点赞状态被保存', async ({ page }) => {
    await page.waitForSelector('.product-card');
    
    const firstProductCard = page.locator('.product-card').first();
    const likeButton = firstProductCard.locator('.like-button');
    
    await expect(likeButton).toBeVisible();
    await expect(likeButton).not.toHaveClass(/liked/);
    
    await likeButton.click();
    
    await expect(likeButton).toHaveClass(/liked/);
    
    const productId = await firstProductCard.locator('.like-button-container').getAttribute('data-product-id');
    const response = await page.request.get(`/api/products/${productId}/like/status`);
    const result = await response.json();
    
    expect(result.success).toBe(true);
    expect(result.data.liked).toBe(true);
  });

  test('AC2: 刷新页面后，点赞状态仍然显示为已点赞', async ({ page }) => {
    await page.waitForSelector('.product-card');
    
    const firstProductCard = page.locator('.product-card').first();
    const likeButton = firstProductCard.locator('.like-button');
    
    await likeButton.click();
    await expect(likeButton).toHaveClass(/liked/);
    
    await page.reload();
    await page.waitForLoadState('networkidle');
    await page.waitForSelector('.product-card');
    
    const reloadedLikeButton = page.locator('.product-card').first().locator('.like-button');
    await expect(reloadedLikeButton).toHaveClass(/liked/);
  });

  test('AC3: 点击未点赞产品的点赞按钮，按钮状态从未点赞变为已点赞，并显示视觉反馈', async ({ page }) => {
    await page.waitForSelector('.product-card');
    
    const firstProductCard = page.locator('.product-card').first();
    const likeButton = firstProductCard.locator('.like-button');
    
    await expect(likeButton).toBeVisible();
    await expect(likeButton).not.toHaveClass(/liked/);
    
    const startTime = Date.now();
    await likeButton.click();
    const endTime = Date.now();
    const responseTime = endTime - startTime;
    
    await expect(likeButton).toHaveClass(/liked/);
    
    expect(responseTime).toBeLessThan(200);
    
    const productId = await firstProductCard.locator('.like-button-container').getAttribute('data-product-id');
    const response = await page.request.get(`/api/products/${productId}/like/status`);
    const result = await response.json();
    
    expect(result.success).toBe(true);
    expect(result.data.liked).toBe(true);
  });

  test('验证点赞按钮的ARIA属性', async ({ page }) => {
    await page.waitForSelector('.product-card');
    
    const firstProductCard = page.locator('.product-card').first();
    const likeButton = firstProductCard.locator('.like-button');
    
    await expect(likeButton).toHaveAttribute('aria-label', '点赞');
    await expect(likeButton).toHaveAttribute('aria-pressed', 'false');
    
    await likeButton.click();
    
    await expect(likeButton).toHaveAttribute('aria-label', '取消点赞');
    await expect(likeButton).toHaveAttribute('aria-pressed', 'true');
  });

  test('验证点赞按钮可以通过键盘操作', async ({ page }) => {
    await page.waitForSelector('.product-card');
    
    const firstProductCard = page.locator('.product-card').first();
    const likeButton = firstProductCard.locator('.like-button');
    
    await expect(likeButton).toBeVisible();
    await expect(likeButton).not.toHaveClass(/liked/);
    
    await likeButton.press('Enter');
    await expect(likeButton).toHaveClass(/liked/);
    
    await likeButton.press('Enter');
    await page.waitForTimeout(500);
    await expect(likeButton).not.toHaveClass(/liked/);
  });
});
