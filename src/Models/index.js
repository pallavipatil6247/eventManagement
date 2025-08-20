/* eslint-disable no-undef */
/* eslint-disable no-unused-vars */
import fs from 'fs';
import path from 'path';
import Sequelize from 'sequelize';
import config from 'config';

/*DB CONFIG*/
const DB_HOST = config.get('DATABASE.DB_HOST');
const DB_NAME = config.get('DATABASE.DB_NAME');
const DB_USER = config.get('DATABASE.DB_USER');
const DB_PASS = config.get('DATABASE.DB_PASS');
const DB_DIALECT = config.get('DATABASE.DB_DIALECT');
const DB_PORT = config.get('DATABASE.DB_PORT');
const POOL = {
  max: 5,
  min: 0,
  acquire: 60000,
  idle: 10000,
};
const RETRY = config.get('DATABASE.RETRY');

/*DB CONNAECTION*/
const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASS, {
  dialectOptions: {
    multipleStatements: true,
    decimalNumbers: true,
  },
  dialect: DB_DIALECT,
  host: DB_HOST,
  define: {
    freezeTableName: true,
  },
  pool: POOL,
  retry: RETRY,
  logging: true,
});

const db = {};
const basename = path.basename(__filename);
fs.readdirSync(__dirname)
  .filter(
    (file) =>
      file.indexOf('.') !== 0 && file !== basename && file.slice(-3) === '.js'
  )
  .forEach((file) => {
    const model = require(path.join(__dirname, file))(
      sequelize,
      Sequelize.DataTypes
    );
    db[model.name] = model;
  });

fs.readdirSync(__dirname)
  .filter((file) => file.indexOf('.js') <= 0)
  .forEach((file) => {
    fs.readdirSync(path.join(__dirname, file))
      .filter(
        (subFile) =>
          subFile.indexOf('.') !== 0 &&
          subFile !== basename &&
          subFile.slice(-3) === '.js'
      )
      .forEach((subFile) => {
        const model = require(path.join(__dirname + '/' + file, subFile))(
          sequelize,
          Sequelize.DataTypes
        );
        db[model.name] = model;
      });
  });

Object.keys(db).forEach((modelName) => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

db.sequelize = sequelize;
db.Sequelize = Sequelize;
module.exports = db;
