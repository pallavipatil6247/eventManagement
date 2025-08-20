/* eslint-disable no-undef */
/* eslint-disable no-unused-vars */
import { sequelize } from './Models';
import routes from './Routes/index.js';
import express from 'express';
import { ValidationError } from 'express-validation';
import config from 'config';
import bodyParser from 'body-parser';

import cors from 'cors';
import useragent from 'express-useragent';
const PORT = config.get('PORT');
const app = express();

app.use(bodyParser.urlencoded({ extended: true, limit: '100mb' }));
app.use(bodyParser.json());
app.use(cors());
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header(
    'Access-Control-Allow-Headers',
    'Origin, X-Requested-With, Content-Type, Accept, Authorization, timeZone, x-token'
  );
  res.header(
    'Access-Control-Allow-Methods',
    'GET, POST, PUT, DELETE, OPTIONS, PATCH'
  );
  next();
});
app.use(useragent.express());

sequelize
  .authenticate()
  .then(() => {
    console.log(`Database connected successfully`);
  })
  .catch((error) => {
    console.log(`error in database connection`, error);
  });

app.use('/', routes);

/*HANDLE ERROE FROM FROM THE REQUEST*/
app.use((err, req, res, next) => {
  if (err instanceof ValidationError) {
    return res.status(err.statusCode).json(err);
  }
  return res.status(500).json(err);
});

/*INIT THE NODE APP*/
const server = app.listen(PORT, () => {
  console.info(`Server is Running on http://localhost:${PORT}`);
});


export default app;
