import { Router } from "express";
import { prisma } from "../lib/prisma.js";
import { honeypotTripped } from "../lib/validate.js";
import { validateBody } from "../middleware/validate.js";
import { newsletterSchema } from "../lib/schemas.js";
import { publicFormLimiter } from "../middleware/rateLimit.js";

export const newsletterRouter = Router();

newsletterRouter.post("/", publicFormLimiter, validateBody(newsletterSchema), async (req, res, next) => {
  try {
    if (honeypotTripped(req.body)) {
      return res.status(201).json({ ok: true });
    }

    await prisma.newsletterSubscriber.upsert({
      where: { email: req.body.email },
      update: {},
      create: { email: req.body.email },
    });

    res.status(201).json({ ok: true });
  } catch (err) {
    next(err);
  }
});
