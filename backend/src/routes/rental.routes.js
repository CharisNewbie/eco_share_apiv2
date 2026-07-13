const express = require('express');
const router = express.Router();
const rentalController = require('../controllers/rental.controller');
const authGuard = require('../middleware/auth.guard');
const roleGuard = require('../middleware/role.guard');
const { body } = require('express-validator');

// Validation middleware
const createRentalValidation = [
  body('item_id').isInt().withMessage('Item ID must be an integer'),
  body('start_date').isISO8601().withMessage('Start date must be a valid date'),
  body('end_date').isISO8601().withMessage('End date must be a valid date')
    .custom((endDate, { req }) => {
      if (new Date(endDate) <= new Date(req.body.start_date)) {
        throw new Error('End date must be after start date');
      }
      return true;
    }),
  body('notes').optional().isString()
];

// All routes require authentication
router.use(authGuard);

// Create rental (renters only)
router.post('/', roleGuard('renter'), createRentalValidation, rentalController.createRental);

// Get user's rentals
router.get('/my-rentals', rentalController.getUserRentals);

// Get specific rental
router.get('/:id', rentalController.getRental);

// Update rental status (owners only)
router.put('/:id/status', roleGuard('owner'), rentalController.updateRentalStatus);

module.exports = router;