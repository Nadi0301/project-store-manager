const { createSaleSchema } = require('../services/validations/saleSchema');
const { productModel } = require('../models');

const generateErrorResponse = (res, message) => {
  console.log(message);
  if (message.includes('required')) {
    return res.status(400).json({ message });
  }
  if (message.includes('greater')) {
    return res.status(422).json({ message });
  }
};

const validateSaleInput = (req, res, next) => {
  for (let index = 0; index < req.body.length; index += 1) {
    const { error } = createSaleSchema.validate(req.body[index]);
    if (error) {
      return generateErrorResponse(res, error.message);
    }
  }

  next();
};

const validateProductInDB = async (req, res, next) => {
  const saleArray = req.body;
  const promises = saleArray.map(({ productId }) => productModel.getById(productId));
  const promiseResult = await Promise.all(promises);
  console.log(promiseResult);
  const notExist = promiseResult.some((products) => !products);
  if (notExist) {
    return res.status(404).json({ message: 'Product not found' });
  }
  return next();
};

module.exports = {
  validateSaleInput,
  validateProductInDB,
};