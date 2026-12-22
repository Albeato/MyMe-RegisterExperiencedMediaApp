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

export async function getItemById(req: Request, res: Response, next: NextFunction) {
  try {
    const item = await itemService.getItemById(req.params.id as string);
    res.status(200).json(item);
  } catch (error) {
    next(error);
  }
}

export async function listItems(_req: Request, res: Response, next: NextFunction) {
  try {
    const items = await itemService.listItems();
    res.status(200).json(items);
  } catch (error) {
    next(error);
  }
}