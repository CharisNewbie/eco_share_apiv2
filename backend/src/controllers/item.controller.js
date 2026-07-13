const itemService = require('../services/item.service');
const { Item, User } = require('../models');
const { successResponse, errorResponse } = require('../utils/response.util');
const { validationResult } = require('express-validator');

class ItemController {

  async createItem(req, res, next) {
    try {
      const errors = validationResult(req);

      if (!errors.isEmpty()) {
        return errorResponse(res, 'Validation failed', 400, {
          errors: errors.array()
        });
      }

      const item = await itemService.createItem(
        req.user.id,
        req.body
      );

      return successResponse(
        res,
        item,
        'Item created successfully',
        201
      );

    } catch (error) {
      next(error);
    }
  }

  async getItems(req, res, next) {
    try {

      const filters = {
        category: req.query.category,
        condition: req.query.condition,
        maxPrice: req.query.maxPrice
      };

      const items = await itemService.getAvailableItems(filters);

      return successResponse(
        res,
        items,
        'Items retrieved successfully'
      );

    } catch (error) {
      next(error);
    }
  }

  async getItem(req, res, next) {
    try {

      const item = await Item.findByPk(req.params.id, {
        include: [
          {
            model: User,
            as: 'owner',
            attributes: ['id', 'name', 'email']
          }
        ]
      });

      if (!item) {
        return errorResponse(res, 'Item not found', 404);
      }

      return successResponse(
        res,
        item,
        'Item retrieved successfully'
      );

    } catch (error) {
      next(error);
    }
  }

  async updateItem(req, res, next) {
    try {

      const item = await itemService.updateItem(
        req.params.id,
        req.user.id,
        req.body
      );

      return successResponse(
        res,
        item,
        'Item updated successfully'
      );

    } catch (error) {
      next(error);
    }
  }

  async deleteItem(req, res, next) {
    try {

      await itemService.deleteItem(
        req.params.id,
        req.user.id
      );

      return successResponse(
        res,
        null,
        'Item deleted successfully'
      );

    } catch (error) {
      next(error);
    }
  }

  async getMyItems(req, res, next) {
    try {

      const items = await Item.findAll({
        where: {
          owner_id: req.user.id
        },
        order: [['created_at', 'DESC']]
      });

      return successResponse(
        res,
        items,
        'Owner items retrieved successfully'
      );

    } catch (error) {
      next(error);
    }
  }
}

module.exports = new ItemController();