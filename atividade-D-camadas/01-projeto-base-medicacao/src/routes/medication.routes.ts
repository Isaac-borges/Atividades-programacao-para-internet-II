import { Router } from "express";

export const medicationRouter = Router({ mergeParams: true });

medicationRouter.get("/");
medicationRouter.post("/");

medicationRouter.get("/:id");
