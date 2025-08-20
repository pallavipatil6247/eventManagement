import express from "express";
import {
  createEvent,
  getEvents,
  registerForEvent,
  getEventRegistrations,
} from "../Controllers/events/events.controller";
import {signup} from '../Controllers/auth/auth.controller'
import { verifyToken, authorizeRoles } from "../Middleware/authentication";

const router = express.Router();

router.post("/signup", signup);

// Admin only can create event
router.post("/", verifyToken, authorizeRoles("admin"), createEvent);

// Public (logged-in users can view)
router.get("/", verifyToken, getEvents);

// Register for event
router.post("/:id/register", verifyToken, authorizeRoles("user"), registerForEvent);

// Admin can view registrations
router.get("/:id/registrations", verifyToken, authorizeRoles("admin"), getEventRegistrations);

export default router;
