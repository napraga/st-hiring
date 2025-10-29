import express from 'express';
import { knex } from 'knex';
import dbConfig from './knexfile';
import { createEventDAL } from './dal/events.dal';
import { createTicketDAL } from './dal/tickets.dal';
import { createGetEventsController } from './controllers/get-events';
import settingsRoutes from './controllers/settings.controller';
import connectDB from './config/mongo';
import dotenv from 'dotenv';
import cors from "cors";

dotenv.config();

const app = express();

app.use(cors({
    origin: "http://localhost:5173" // frontend with port
  }));

// initialize Knex
const Knex = knex(dbConfig.development);

// Initialize DALs
const eventDAL = createEventDAL(Knex);
const TicketDAL = createTicketDAL(Knex);

// connect Mongo only if not in test mode
if (process.env.NODE_ENV !== 'test') {
  connectDB();
}

app.use(express.json());

app.use('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use(
  '/events',
  createGetEventsController({ eventsDAL: eventDAL, ticketsDAL: TicketDAL })
);

app.use('/settings', settingsRoutes);

app.use('/', (_req, res) => {
  res.json({ message: 'Hello API' });
});

export { app };
