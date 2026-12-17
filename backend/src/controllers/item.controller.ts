import { Request, Response, NextFunction } from "express";
import * as itemService from "../services/item.service";

export async function createItem(req: Request, res: Response, next: NextFunction) {
  try {
    const item = await itemService.createItem(req.body);
    res.status(201).json(item);
  } catch (error) {
    next(error);
  }
}