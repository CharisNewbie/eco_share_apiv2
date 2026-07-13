const { Item, User, Rental } = require('../models');
const { Op } = require('sequelize');

class ItemService {
  /**
   * Get available items with filtering
   */
  async getAvailableItems(filters = {}) {
    const where = {
      is_active: true,
      stock_available: { [Op.gt]: 0 }
    };

    if (filters.category) {
      where.category = filters.category;
    }

    if (filters.condition) {
      where.item_condition = filters.condition;
    }

    if (filters.maxPrice) {
      where.daily_rate = { [Op.lte]: filters.maxPrice };
    }

    const items = await Item.findAll({
      where,
      include: [{ model: User, as: 'owner', attributes: ['id', 'name', 'email'] }],
      order: [['created_at', 'DESC']]
    });

    return items;
  }

  /**
   * Create new item with validation
   */
  async createItem(ownerId, itemData) {
    const item = await Item.create({
      owner_id: ownerId,
      ...itemData,
      stock_available: itemData.stock_total // Initially all stock is available
    });

    return item;
  }

  /**
   * Update item with ownership verification
   */
  async updateItem(itemId, ownerId, updateData) {
    const item = await Item.findByPk(itemId);

    if (!item) {
      throw new Error('Item not found');
    }

    if (item.owner_id !== ownerId) {
      throw new Error('You can only update your own items');
    }

    // Prevent stock_available from exceeding stock_total
    if (updateData.stock_total && updateData.stock_total < item.stock_available) {
      throw new Error('Cannot set total stock below currently available stock');
    }

    await item.update(updateData);
    return item;
  }

  /**
   * Delete item with rental check
   */
  async deleteItem(itemId, ownerId) {
    const item = await Item.findByPk(itemId, {
      include: [{ model: Rental, as: 'rentals', where: { status: ['pending', 'active'] }, required: false }]
    });

    if (!item) {
      throw new Error('Item not found');
    }

    if (item.owner_id !== ownerId) {
      throw new Error('You can only delete your own items');
    }

    if (item.rentals && item.rentals.length > 0) {
      throw new Error('Cannot delete item with active rentals');
    }

    await item.destroy();
    return true;
  }
}

module.exports = new ItemService();