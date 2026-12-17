import { Router } from "express";
import { encountersController } from "../controllers/encounters.controller";
import { validate } from "../middlewares/validate";
import { createEncounterSchema } from "../validation/encounters.schemas";

export const encountersRouter = Router({ mergeParams: true });

encountersRouter.get("/", encountersController.list);
encountersRouter.post("/", validate(createEncounterSchema), encountersController.create);
