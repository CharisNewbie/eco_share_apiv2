const User = require('./User');
const Item = require('./Item');
const Rental = require('./Rental');

// User → Items (One owner has many items)
User.hasMany(Item, {
  foreignKey: 'owner_id',
  as: 'items'
});
Item.belongsTo(User, {
  foreignKey: 'owner_id',
  as: 'owner'
});

// User → Rentals as Renter
User.hasMany(Rental, {
  foreignKey: 'renter_id',
  as: 'rentals_as_renter'
});
Rental.belongsTo(User, {
  foreignKey: 'renter_id',
  as: 'renter'
});

// User → Rentals as Owner
User.hasMany(Rental, {
  foreignKey: 'owner_id',
  as: 'rentals_as_owner'
});
Rental.belongsTo(User, {
  foreignKey: 'owner_id',
  as: 'owner'
});

// Item → Rentals
Item.hasMany(Rental, {
  foreignKey: 'item_id',
  as: 'rentals'
});
Rental.belongsTo(Item, {
  foreignKey: 'item_id',
  as: 'item'
});

module.exports = { User, Item, Rental };