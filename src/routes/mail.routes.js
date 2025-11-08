import express from "express";
import { getAllMessage } from "../controllers/mail.controller.js";

const router = express.Router();

router.get("/", getAllMessage);

export default router;
