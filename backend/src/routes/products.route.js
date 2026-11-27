const router = require('express').Router();
const { productsController } = require('../controllers');
const { validateName, validateProductId } = require('../middlewares/products.middleware');

router.get('/', productsController.getAll);
router.get('/:id', productsController.getById);
router.post('/', validateName, productsController.insert);
router.put('/:id', validateName, validateProductId, productsController.update);
router.delete('/:id', validateProductId, productsController.deleteProduct);

module.exports = router;