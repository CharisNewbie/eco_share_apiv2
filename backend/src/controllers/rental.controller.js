const rentalService = require('../services/rental.service');
const { successResponse, errorResponse } = require('../utils/response.util');
const { validationResult } = require('express-validator');
const Rental = require('../models/Rental');
const Item = require('../models/Item');
const User = require('../models/User');

class RentalController {
  async createRental(req, res, next) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return errorResponse(res, 'Validation failed', 400, { errors: errors.array() });
      }

      const { item_id, start_date, end_date, notes } = req.body;
      const renterId = req.user.id;

      const rental = await rentalService.createRental(
        renterId,
        item_id,
        start_date,
        end_date,
        notes
      );

      return successResponse(res, rental, 'Rental created successfully', 201);
    } catch (error) {
      next(error);
    }
  }

  async getRental(req, res, next) {
    try {
      const { id } = req.params;
      const rental = await Rental.findByPk(id, {
        include: [
          { model: Item, as: 'item' },
          { model: User, as: 'renter' },
          { model: User, as: 'owner' }
        ]
      });

      if (!rental) {
        return errorResponse(res, 'Rental not found', 404);
      }

      // Authorization check
      if (rental.renter_id !== req.user.id && rental.owner_id !== req.user.id) {
        return errorResponse(res, 'Access denied', 403);
      }

      return successResponse(res, rental, 'Rental retrieved successfully');
    } catch (error) {
      next(error);
    }
  }

  async getUserRentals(req, res, next) {
    try {
      const { page = 1, limit = 10 } = req.query;
      const result = await rentalService.getUserRentals(
        req.user.id,
        req.user.role,
        parseInt(page),
        parseInt(limit)
      );

      return successResponse(res, result, 'Rentals retrieved successfully');
    } catch (error) {
      next(error);
    }
  }

  async updateRentalStatus(req, res, next) {
    try {
      const { id } = req.params;
      const { status } = req.body;

      const rental = await rentalService.updateRentalStatus(
        id,
        status,
        req.user.id,
        req.user.role
      );

      return successResponse(res, rental, 'Rental status updated successfully');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new RentalController();