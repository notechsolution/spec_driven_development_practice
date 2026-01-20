import express from 'express';
import { LikeModel } from '../models/like.js';
import { ProductModel } from '../models/product.js';
import { validateProductId } from '../middleware/validation.js';

const router = express.Router();

router.post('/products/:id/like', validateProductId, async (req, res, next) => {
  try {
    const productId = req.productId;

    const product = await ProductModel.getById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        error: { message: 'Product not found' }
      });
    }

    const like = await LikeModel.like(productId);
    
    res.status(201).json({
      success: true,
      data: like
    });
  } catch (error) {
    next(error);
  }
});

router.delete('/products/:id/like', validateProductId, async (req, res, next) => {
  try {
    const productId = req.productId;

    const product = await ProductModel.getById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        error: { message: 'Product not found' }
      });
    }

    const result = await LikeModel.unlike(productId);
    
    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    next(error);
  }
});

router.get('/likes', async (req, res, next) => {
  try {
    const likedProducts = await LikeModel.getAll();
    
    res.json({
      success: true,
      data: likedProducts
    });
  } catch (error) {
    next(error);
  }
});

router.delete('/likes', async (req, res, next) => {
  try {
    await LikeModel.deleteAll();
    
    res.json({
      success: true,
      data: { message: 'All likes deleted' }
    });
  } catch (error) {
    next(error);
  }
});

router.get('/products/:id/like/status', validateProductId, async (req, res, next) => {
  try {
    const productId = req.productId;

    const product = await ProductModel.getById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        error: { message: 'Product not found' }
      });
    }

    const status = await LikeModel.getLikeStatus(productId);
    
    res.json({
      success: true,
      data: status
    });
  } catch (error) {
    next(error);
  }
});

router.get('/products/:id/like', validateProductId, async (req, res, next) => {
  try {
    const productId = req.productId;

    const product = await ProductModel.getById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        error: { message: 'Product not found' }
      });
    }

    const like = await LikeModel.getByProductId(productId);
    
    if (!like) {
      return res.status(404).json({
        success: false,
        error: { message: 'Like not found' }
      });
    }
    
    res.json({
      success: true,
      data: like
    });
  } catch (error) {
    next(error);
  }
});

export default router;
