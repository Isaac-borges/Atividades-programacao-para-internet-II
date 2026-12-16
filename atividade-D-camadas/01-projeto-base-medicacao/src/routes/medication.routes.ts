import { Router } from "express";
import * as medicationController from "../controllers/medication.controllers";

export const medicationRouter = Router();

medicationRouter.get("/", medicationController.list);

medicationRouter.post("/", medicationController.create);

medicationRouter.get("/:id", medicationController.findById);

medicationRouter.delete("/:id", medicationController.remove);
