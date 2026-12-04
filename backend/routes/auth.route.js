import { Router } from "express";
import bcrypt from "bcryptjs";
import AuthUser from "../models/AuthUser.js";

const router = Router();

router.post("/register", async (req, res) => {
  const { name, email, password } = req.body ?? {};
  const normalizedEmail = typeof email === "string" ? email.trim().toLowerCase() : "";

  if (
    typeof name !== "string" ||
    !name.trim() ||
    !normalizedEmail ||
    typeof password !== "string" ||
    password.length < 8
  ) {
    return res.status(400).json({ error: "Name, valid email, and password (at least 8 characters) are required." });
  }

  try {
    const existingUser = await AuthUser.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(409).json({ error: "An account with that email already exists." });
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await AuthUser.create({
      name: name.trim(),
      email: normalizedEmail,
      password: passwordHash,
    });

    return res.status(201).json({
      user: { id: user.id, name: user.name, email: user.email },
    });
  } catch (error) {
    console.error("Error registering user", error);
    return res.status(500).json({ error: "Unable to create account." });
  }
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body ?? {};
  const normalizedEmail = typeof email === "string" ? email.trim().toLowerCase() : "";

  if (!normalizedEmail || typeof password !== "string" || !password) {
    return res.status(400).json({ error: "Email and password are required." });
  }

  try {
    const user = await AuthUser.findOne({ email: normalizedEmail });
    if (!user) {
      return res.status(401).json({ error: "Invalid email or password." });
    }

    const isHashedPassword = /^\$2[aby]\$/.test(user.password);
    const passwordMatches = isHashedPassword
      ? await bcrypt.compare(password, user.password)
      : password === user.password;

    if (!passwordMatches) {
      return res.status(401).json({ error: "Invalid email or password." });
    }

    if (!isHashedPassword) {
      user.password = await bcrypt.hash(password, 12);
      await user.save();
    }

    return res.status(200).json({
      user: { id: user.id, name: user.name, email: user.email },
    });
  } catch (error) {
    console.error("Error logging in user", error);
    return res.status(500).json({ error: "Unable to log in." });
  }
});

export default router;
