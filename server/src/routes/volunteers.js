import { Router } from "express";
import { prisma } from "../lib/prisma.js";
import { honeypotTripped } from "../lib/validate.js";
import { validateBody } from "../middleware/validate.js";
import { volunteerSchema } from "../lib/schemas.js";
import { publicFormLimiter } from "../middleware/rateLimit.js";

export const volunteersRouter = Router();

volunteersRouter.post("/", publicFormLimiter, validateBody(volunteerSchema), async (req, res, next) => {
  try {
    if (honeypotTripped(req.body)) {
      return res.status(201).json({ ok: true });
    }

    const { name, email, phone, interestArea, message } = req.body;
    const volunteer = await prisma.volunteer.create({
      data: {
        name,
        email,
        phone: phone || null,
        interestArea,
        message: message || null,
      },
    });

    res.status(201).json({ ok: true, id: volunteer.id });
  } catch (err) {
    next(err);
  }
});
