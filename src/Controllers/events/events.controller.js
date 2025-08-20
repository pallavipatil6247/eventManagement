/* eslint-disable no-unused-vars */
import { events, registrations, users } from "../../Models";
import { successResponse, errorResponse } from "../../Helpers/responce";

/**
 * POST /events
 * Admin Only
 */
export const createEvent = async (req, res) => {
  try {
    const { title, description, date } = req.body;

    const event = await events.create({
      title,
      description,
      date,
      createdBy: req.user.userId,
    });

    return successResponse(req, res, event, "Event created successfully");
  } catch (error) {
    return errorResponse(req, res, "Create event failed", error.message, 500);
  }
};

/**
 * GET /events
 * Public (logged-in users)
 */
export const getEvents = async (req, res) => {
  try {
    const allEvents = await events.findAll({
      include: [{ model: users, as: "creator", attributes: ["userId", "name", "email"] }],
    });

    return successResponse(req, res, allEvents, "Events fetched successfully");
  } catch (error) {
    return errorResponse(req, res, "Fetch events failed", error.message, 500);
  }
};

/**
 * POST /events/:id/register
 * User only
 */
export const registerForEvent = async (req, res) => {
  try {
    const { id } = req.params;

    // Check if event exists
    const event = await events.findByPk(id);
    if (!event) {
      return errorResponse(req, res, "Event not found", "Invalid event id", 404);
    }

    // Check duplicate registration
    const alreadyRegistered = await registrations.findOne({
      where: { userId: req.user.userId, eventId: id },
    });
    if (alreadyRegistered) {
      return errorResponse(req, res, "Already registered", "Duplicate registration", 400);
    }

    const registration = await registrations.create({
      userId: req.user.userId,
      eventId: id,
      registeredAt: new Date(),
    });

    return successResponse(req, res, registration, "Registered successfully");
  } catch (error) {
    return errorResponse(req, res, "Registration failed", error.message, 500);
  }
};

/**
 * GET /events/:id/registrations
 * Admin only
 */
export const getEventRegistrations = async (req, res) => {
  try {
    const { id } = req.params;

    const event = await events.findByPk(id);
    if (!event) {
      return errorResponse(req, res, "Event not found", "Invalid event id", 404);
    }

    const registeredUsers = await registrations.findAll({
      where: { eventId: id },
      include: [{ model: users, as: "user", attributes: ["userId", "name", "email"] }],
    });

    return successResponse(req, res, registeredUsers, "Registrations fetched successfully");
  } catch (error) {
    return errorResponse(req, res, "Fetch registrations failed", error.message, 500);
  }
};
