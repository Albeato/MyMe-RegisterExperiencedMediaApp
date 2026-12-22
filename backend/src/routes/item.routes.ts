import { Router } from "express";
import { createItem, getItemById, listItems } from "../controllers/item.controller";

const router = Router();

router.get("/", listItems);
router.get("/:id", getItemById);
router.post("/", createItem);

export default router;