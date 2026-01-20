function validateProductId(req, res, next) {
  const productId = parseInt(req.params.id);
  
  if (isNaN(productId) || productId <= 0) {
    return res.status(400).json({
      success: false,
      error: 'Invalid product ID'
    });
  }
  
  req.productId = productId;
  next();
}

function sanitizeInput(req, res, next) {
  if (req.body) {
    Object.keys(req.body).forEach(key => {
      if (typeof req.body[key] === 'string') {
        req.body[key] = req.body[key].trim();
      }
    });
  }
  next();
}

export { validateProductId, sanitizeInput };
