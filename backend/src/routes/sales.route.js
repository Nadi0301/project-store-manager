const route = require('express').Router();
const { salesController, productsController } = require('../controllers');
const { validateName, validateProductId } = require('../middlewares/products.middleware');
const { validateSaleInput, validateProductInDB } = require('../middlewares/sale.middlewares');

route.get('/', salesController.getAll);
route.get('/:id', salesController.getById);
route.post('/', validateSaleInput, validateProductInDB, salesController.insert);
route.put('/:id', validateName, validateProductId, productsController.update);

module.exports = route;