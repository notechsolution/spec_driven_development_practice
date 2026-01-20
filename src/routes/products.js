import express from 'express';
import { ProductModel } from '../models/product.js';

const router = express.Router();

// 获取所有产品
router.get('/', async (req, res) => {
  try {
    const products = await ProductModel.getAll();
    res.json({
      success: true,
      data: products
    });
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({
      success: false,
      error: '获取产品列表失败'
    });
  }
});

// 根据分类获取产品
router.get('/category/:category', async (req, res) => {
  try {
    // Express 会自动解码 URL 参数
    const category = decodeURIComponent(req.params.category);
    const products = await ProductModel.getByCategory(category);
    res.json({
      success: true,
      data: products
    });
  } catch (error) {
    console.error('Error fetching products by category:', error);
    res.status(500).json({
      success: false,
      error: '获取产品列表失败'
    });
  }
});

// 获取单个产品详情
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const product = await ProductModel.getById(id);
    
    if (!product) {
      return res.status(404).json({
        success: false,
        error: '产品不存在'
      });
    }
    
    res.json({
      success: true,
      data: product
    });
  } catch (error) {
    console.error('Error fetching product:', error);
    res.status(500).json({
      success: false,
      error: '获取产品详情失败'
    });
  }
});

export default router;
