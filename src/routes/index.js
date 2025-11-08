import express from "express";
import mailRoutes from "./mail.routes.js";
import { index } from "../controllers/main.controller.js";

const router = express.Router();

router.get("/", index);

router.use("mail", mailRoutes);

export default router;
