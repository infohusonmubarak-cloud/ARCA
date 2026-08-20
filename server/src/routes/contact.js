import { Router } from "express";
import { prisma } from "../lib/prisma.js";
import { honeypotTripped } from "../lib/validate.js";
import { validateBody } from "../middleware/validate.js";
import { contactSchema } from "../lib/schemas.js";
import { publicFormLimiter } from "../middleware/rateLimit.js";

export const contactRouter = Router();

contactRouter.post("/", publicFormLimiter, validateBody(contactSchema), async (req, res, next) => {
  try {
    if (honeypotTripped(req.body)) {
      // Pretend success so bots don't learn the honeypot worked.
      return res.status(201).json({ ok: true });
    }

    const { name, email, subject, message } = req.body;
    const submission = await prisma.contactSubmission.create({
      data: { name, email, subject, message },
    });

    res.status(201).json({ ok: true, id: submission.id });
  } catch (err) {
    next(err);
  }
});
