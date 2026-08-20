// Wraps a zod schema as Express middleware. Replaces req.body with the
// parsed (trimmed/coerced) result on success; returns 400 with a plain
// first-error message on failure — never the raw zod issue array, which
// can be verbose enough to be a minor info-leak about internal field names.
export function validateBody(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.body ?? {});
    if (!result.success) {
      const first = result.error.issues[0];
      return res.status(400).json({ error: first?.message ? `Invalid ${first.path.join(".")}` : "Invalid request." });
    }
    req.body = result.data;
    next();
  };
}
