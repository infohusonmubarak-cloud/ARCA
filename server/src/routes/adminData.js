import { Router } from "express";
import { prisma } from "../lib/prisma.js";
import { requireAdmin } from "../middleware/auth.js";
import { validateBody } from "../middleware/validate.js";
import { patchContactedSchema, patchReadSchema } from "../lib/schemas.js";
import { logAdminAction } from "../lib/logger.js";

export const adminDataRouter = Router();
adminDataRouter.use(requireAdmin);

// ---- Dashboard -------------------------------------------------------

adminDataRouter.get("/dashboard", async (req, res, next) => {
  try {
    const [totalAgg, recentDonations, monthlyRaw, volunteerCount, contactCount, unreadContactCount, subscriberCount] =
      await Promise.all([
        prisma.donation.aggregate({
          where: { status: "PAID" },
          _sum: { amountCents: true },
          _count: true,
        }),
        prisma.donation.findMany({
          where: { status: "PAID" },
          orderBy: { createdAt: "desc" },
          take: 10,
          select: {
            id: true,
            amountCents: true,
            currency: true,
            frequency: true,
            donorName: true,
            donorEmail: true,
            createdAt: true,
          },
        }),
        // SQL-injection note: this is a fully static query — no request
        // input is interpolated into it at all, so there's nothing here
        // for an attacker to inject through. Every other query in this
        // codebase goes through Prisma's query builder, which parameterizes
        // values automatically; this is the only $queryRaw in the app.
        prisma.$queryRaw`
          SELECT to_char(date_trunc('month', "createdAt"), 'YYYY-MM') AS month,
                 SUM("amountCents")::bigint AS "totalCents",
                 COUNT(*)::int AS count
          FROM "Donation"
          WHERE status = 'PAID' AND "createdAt" >= NOW() - INTERVAL '12 months'
          GROUP BY 1
          ORDER BY 1
        `,
        prisma.volunteer.count(),
        prisma.contactSubmission.count(),
        prisma.contactSubmission.count({ where: { read: false } }),
        prisma.newsletterSubscriber.count(),
      ]);

    res.json({
      totalDonationCents: totalAgg._sum.amountCents ?? 0,
      totalDonationCount: totalAgg._count,
      recentDonations,
      monthlyTotals: monthlyRaw.map((r) => ({
        month: r.month,
        totalCents: Number(r.totalCents),
        count: r.count,
      })),
      volunteerCount,
      contactCount,
      unreadContactCount,
      subscriberCount,
    });
  } catch (err) {
    next(err);
  }
});

// ---- Volunteers --------------------------------------------------------

adminDataRouter.get("/volunteers", async (req, res, next) => {
  try {
    const volunteers = await prisma.volunteer.findMany({ orderBy: { createdAt: "desc" } });
    res.json({ volunteers });
  } catch (err) {
    next(err);
  }
});

adminDataRouter.patch("/volunteers/:id", validateBody(patchContactedSchema), async (req, res, next) => {
  try {
    const volunteer = await prisma.volunteer.update({
      where: { id: req.params.id },
      data: { contacted: req.body.contacted },
    });
    logAdminAction(req.admin.email, "volunteer_marked", { id: volunteer.id, contacted: volunteer.contacted });
    res.json({ volunteer });
  } catch (err) {
    if (err.code === "P2025") return res.status(404).json({ error: "Volunteer not found." });
    next(err);
  }
});

// ---- Contact submissions ------------------------------------------------

adminDataRouter.get("/contacts", async (req, res, next) => {
  try {
    const contacts = await prisma.contactSubmission.findMany({ orderBy: { createdAt: "desc" } });
    res.json({ contacts });
  } catch (err) {
    next(err);
  }
});

adminDataRouter.patch("/contacts/:id", validateBody(patchReadSchema), async (req, res, next) => {
  try {
    const contact = await prisma.contactSubmission.update({
      where: { id: req.params.id },
      data: { read: req.body.read },
    });
    logAdminAction(req.admin.email, "contact_marked", { id: contact.id, read: contact.read });
    res.json({ contact });
  } catch (err) {
    if (err.code === "P2025") return res.status(404).json({ error: "Submission not found." });
    next(err);
  }
});

// ---- Newsletter subscribers ----------------------------------------------

adminDataRouter.get("/newsletter", async (req, res, next) => {
  try {
    const subscribers = await prisma.newsletterSubscriber.findMany({ orderBy: { createdAt: "desc" } });
    res.json({ subscribers });
  } catch (err) {
    next(err);
  }
});

adminDataRouter.get("/newsletter/export.csv", async (req, res, next) => {
  try {
    const subscribers = await prisma.newsletterSubscriber.findMany({ orderBy: { createdAt: "desc" } });
    const rows = [
      "email,subscribed_at",
      ...subscribers.map((s) => `${s.email},${s.createdAt.toISOString()}`),
    ];
    logAdminAction(req.admin.email, "newsletter_exported", { count: subscribers.length });
    res.setHeader("Content-Type", "text/csv");
    res.setHeader("Content-Disposition", "attachment; filename=arca-newsletter-subscribers.csv");
    res.send(rows.join("\n"));
  } catch (err) {
    next(err);
  }
});
