const authService = require('../services/auth.service');
const { successResponse, errorResponse } = require('../utils/response.util');
const { validationResult } = require('express-validator');

class AuthController {
  async register(req, res, next) {
    try {
      const errors = validationResult(req);

      if (!errors.isEmpty()) {
        return errorResponse(res, 'Validation failed', 400, {
          errors: errors.array()
        });
      }

      const result = await authService.register(req.body);

      return successResponse(
        res,
        result,
        'User registered successfully',
        201
      );
    } catch (error) {
      next(error);
    }
  }

  async login(req, res, next) {
    try {
      const errors = validationResult(req);

      if (!errors.isEmpty()) {
        return errorResponse(res, 'Validation failed', 400, {
          errors: errors.array()
        });
      }

      const { email, password } = req.body;

      const result = await authService.login(email, password);

      return successResponse(
        res,
        result,
        'Login successful'
      );
    } catch (error) {
      next(error);
    }
  }

  async getProfile(req, res) {
    return successResponse(
      res,
      req.user,
      'Profile retrieved successfully'
    );
  }

  async updateProfile(req, res, next) {
    try {
      await req.user.update(req.body);

      return successResponse(
        res,
        req.user,
        'Profile updated successfully'
      );
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new AuthController();