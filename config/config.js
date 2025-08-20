 
import config from 'config';

/*THIS FILE IS REQUIRED FOR DB MIGRATION SCRIPT*/
const x = {
  development: {
    username: config.get('DATABASE.DB_USER'),
    password: config.get('DATABASE.DB_PASS'),
    database: config.get('DATABASE.DB_NAME'),
    host: config.get('DATABASE.DB_HOST'),
    dialect: config.get('DATABASE.DB_DIALECT'),
  },
};

module.exports = x;