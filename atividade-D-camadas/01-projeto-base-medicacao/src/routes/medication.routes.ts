import { Router } from "express";
import * as medicationController from "../controllers/medication.controllers";

import { validate } from "../middlewares/validate";
import { createMedicationSchema } from "../validation/medication.schemas";

export const medicationRouter = Router();

medicationRouter.get("/", medicationController.list);

medicationRouter.post(
  "/",
  validate(createMedicationSchema),
  medicationController.create
);

medicationRouter.get("/:id", medicationController.findById);

medicationRouter.delete("/:id", medicationController.remove);
