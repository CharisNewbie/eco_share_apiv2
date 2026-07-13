const { Rental, Item, User } = require('../models');
const { sequelize } = require('../config/database');
const { Op } = require('sequelize');

class RentalService {
  /**
   * Calculate total cost for rental
   * Business logic: total_days * daily_rate
   */
  calculateRentalCost(dailyRate, startDate, endDate) {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const timeDiff = end.getTime() - start.getTime();
    const totalDays = Math.ceil(timeDiff / (1000 * 3600 * 24)) + 1; // Include both start and end day
    
    const totalCost = dailyRate * totalDays;
    
    return { totalDays, totalCost };
  }

  /**
   * Check if item is available for rental period
   * Edge case: Prevent date conflicts with existing rentals
   */
  async checkAvailability(itemId, startDate, endDate, excludeRentalId = null) {
    const item = await Item.findByPk(itemId);
    
    if (!item) {
      throw new Error('Item not found');
    }

    if (!item.is_active) {
      throw new Error('Item is not available for rental');
    }

    if (item.stock_available < 1) {
      throw new Error('Item is out of stock');
    }

    // Check for date conflicts with active rentals
    const conflictingRentals = await Rental.count({
      where: {
        item_id: itemId,
        status: ['pending', 'active'],
        [Op.or]: [
          {
            // New rental starts during existing rental
            start_date: { [Op.lte]: endDate },
            end_date: { [Op.gte]: startDate }
          }
        ],
        ...(excludeRentalId && { id: { [Op.ne]: excludeRentalId } })
      }
    });

    if (conflictingRentals > 0) {
      throw new Error('Item is already booked for the selected dates');
    }

    return true;
  }

  /**
   * Create rental with transaction to prevent race conditions
   * Edge case: Use database transaction for atomic operations
   */
  async createRental(renterId, itemId, startDate, endDate, notes = null) {
    const transaction = await sequelize.transaction();

    try {
      // Get item with lock to prevent concurrent bookings
      const item = await Item.findByPk(itemId, {
        lock: transaction.LOCK.UPDATE,
        transaction
      });

      if (!item) {
        throw new Error('Item not found');
      }

      // Prevent owner from renting their own item
      if (item.owner_id === renterId) {
        throw new Error('You cannot rent your own item');
      }

      // Check availability
      await this.checkAvailability(itemId, startDate, endDate);

      // Calculate cost
      const { totalDays, totalCost } = this.calculateRentalCost(
        parseFloat(item.daily_rate),
        startDate,
        endDate
      );

      // Create rental
      const rental = await Rental.create({
        item_id: itemId,
        renter_id: renterId,
        owner_id: item.owner_id,
        start_date: startDate,
        end_date: endDate,
        total_days: totalDays,
        daily_rate: item.daily_rate,
        total_cost: totalCost,
        status: 'pending',
        notes
      }, { transaction });

      // Update item stock (automated stock checking)
      await item.decrement('stock_available', { transaction });

      await transaction.commit();

      // Reload with associations
      await rental.reload({
        include: [
          { model: Item, as: 'item' },
          { model: User, as: 'renter' },
          { model: User, as: 'owner' }
        ]
      });

      return rental;
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }

  /**
   * Update rental status with inventory management
   */
  async updateRentalStatus(rentalId, newStatus, userId, userRole) {
    const transaction = await sequelize.transaction();

    try {
      const rental = await Rental.findByPk(rentalId, {
        include: [{ model: Item, as: 'item' }],
        transaction
      });

      if (!rental) {
        throw new Error('Rental not found');
      }

      // Authorization check
      if (userRole === 'owner' && rental.owner_id !== userId) {
        throw new Error('You can only update rentals for your own items');
      }

      const validTransitions = {
        pending: ['active', 'cancelled'],
        active: ['completed', 'cancelled'],
        completed: [],
        cancelled: []
      };

      if (!validTransitions[rental.status].includes(newStatus)) {
        throw new Error(`Cannot transition from ${rental.status} to ${newStatus}`);
      }

      rental.status = newStatus;
      await rental.save({ transaction });

      // If cancelled, restore stock
      if (newStatus === 'cancelled' || newStatus === 'completed') {
        await rental.item.increment('stock_available', { transaction });
      }

      await transaction.commit();
      return rental;
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }

  /**
   * Get user's rentals with pagination
   */
  async getUserRentals(userId, userRole, page = 1, limit = 10) {
    const offset = (page - 1) * limit;
    
    const whereClause = userRole === 'owner' 
      ? { owner_id: userId }
      : { renter_id: userId };

    const { count, rows } = await Rental.findAndCountAll({
      where: whereClause,
      include: [
        { model: Item, as: 'item' },
        { model: User, as: 'renter' },
        { model: User, as: 'owner' }
      ],
      order: [['created_at', 'DESC']],
      limit,
      offset
    });

    return {
      rentals: rows,
      pagination: {
        total: count,
        page,
        limit,
        totalPages: Math.ceil(count / limit)
      }
    };
  }
}

module.exports = new RentalService();