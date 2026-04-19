const fs = require('fs');
const path = require('path');
const { Sequelize } = require('sequelize');

const dialect = process.env.DB_DIALECT || 'sqlite';
const storage = process.env.DB_STORAGE || path.join(__dirname, '../../data/database.sqlite');

const dbDir = path.dirname(storage);
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

const sequelizeOptions = {
  dialect,
  logging: false,
};

if (dialect === 'sqlite') {
  sequelizeOptions.storage = storage;
} else {
  sequelizeOptions.host = process.env.DB_HOST || 'localhost';
  sequelizeOptions.port = process.env.DB_PORT || 5432;
  sequelizeOptions.username = process.env.DB_USER || 'postgres';
  sequelizeOptions.password = process.env.DB_PASSWORD || 'postgres';
  sequelizeOptions.database = process.env.DB_NAME || 'meditrack';
}

const sequelize = new Sequelize(sequelizeOptions);

module.exports = sequelize;
