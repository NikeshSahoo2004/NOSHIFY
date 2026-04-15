import express from "express";
import { logiUser } from "../controller/auth.js";

const router = express.Router();

router.post("/login", logiUser);
export default router;