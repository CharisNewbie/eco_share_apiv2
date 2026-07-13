const express = require('express');
const router = express.Router();

const authController = require('../controllers/auth.controller');
const authGuard = require('../middleware/auth.guard');

const { body } = require('express-validator');

const registerValidation = [
  body('email').isEmail(),
  body('password').isLength({ min: 6 }),
  body('name').notEmpty(),
  body('role').isIn(['owner', 'renter'])
];

const loginValidation = [
  body('email').isEmail(),
  body('password').notEmpty()
];

router.post(
  '/register',
  registerValidation,
  authController.register
);

router.post(
  '/login',
  loginValidation,
  authController.login
);

router.get(
  '/profile',
  authGuard,
  authController.getProfile
);

router.put(
  '/profile',
  authGuard,
  authController.updateProfile
);

module.exports = router;