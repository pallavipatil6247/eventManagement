import express  from 'express';
import events from './events'
const app = express()

app.route('/events',events)
export default app;

