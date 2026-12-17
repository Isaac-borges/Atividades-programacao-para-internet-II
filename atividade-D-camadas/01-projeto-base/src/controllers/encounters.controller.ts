import type { Request, Response } from "express";
import { encountersService } from "../services/encounters.service";

export const encountersController = {
  list(req: Request, res: Response): void {
    const encounters = encountersService.listByPatient(String(req.params.id));
    res.status(200).json(encounters);
  },

  create(req: Request, res: Response): void {
    const created = encountersService.create(String(req.params.id), req.body);
    res.status(201).json(created);
  },
};
