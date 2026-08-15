import jwt from "jsonwebtoken";
import { prisma } from "../lib/prisma.js";

const SECRET = process.env.JWT_SECRET || "dev-secret-change-me";

export function signToken(user) {
  return jwt.sign({ sub: user.id }, SECRET, { expiresIn: "30d" });
}

export async function authRequired(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) return res.status(401).json({ error: "Not authenticated" });
  try {
    const payload = jwt.verify(token, SECRET);
    const user = await prisma.user.findUnique({ where: { id: payload.sub } });
    if (!user || !user.approved) return res.status(401).json({ error: "Not authenticated" });
    req.user = user;
    next();
  } catch {
    return res.status(401).json({ error: "Invalid or expired session" });
  }
}

export function requireAdmin(req, res, next) {
  if (req.user?.role !== "admin") return res.status(403).json({ error: "Admin only" });
  next();
}

export function requirePerm(key) {
  return (req, res, next) => {
    if (req.user?.role === "admin" || req.user?.permissions?.[key]) return next();
    return res.status(403).json({ error: `Missing permission: ${key}` });
  };
}

export function publicUser(user) {
  const { passwordHash, failedAttempts, lockedUntil, ...rest } = user;
  return rest;
}
