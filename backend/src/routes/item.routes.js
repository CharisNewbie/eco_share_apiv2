const express = require('express');
const router = express.Router();

const itemController = require('../controllers/item.controller');

const authGuard = require('../middleware/auth.guard');
const roleGuard = require('../middleware/role.guard');

const { body } = require('express-validator');

const createItemValidation = [
  body('name').notEmpty(),
  body('category').notEmpty(),
  body('daily_rate').isNumeric(),
  body('stock_total').isInt({ min: 1 })
];

// Public
router.get('/', itemController.getItems);

// Protected
router.use(authGuard);

router.get('/my-items', roleGuard('owner'), itemController.getMyItems);

router.post(
  '/',
  roleGuard('owner'),
  createItemValidation,
  itemController.createItem
);

router.put(
  '/:id',
  roleGuard('owner'),
  itemController.updateItem
);

router.delete(
  '/:id',
  roleGuard('owner'),
  itemController.deleteItem
);

router.get('/:id', itemController.getItem);

module.exports = router;