import express from "express";
import prisma from "../prismaClient.js";
import auth from "../middleware/auth.js";

const router = express.Router();

router.post("/", auth, async (req, res) => {
  const stream = await prisma.stream.create({
    data: { title: req.body.title, creatorId: req.user.id }
  });
  res.json(stream);
});

router.get("/", async (req, res) => {
  const streams = await prisma.stream.findMany();
  res.json(streams);
});

export default router;
