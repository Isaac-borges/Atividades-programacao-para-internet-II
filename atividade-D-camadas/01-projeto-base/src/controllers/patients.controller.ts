import type { Request, Response } from "express";
import { patientsService } from "../services/patients.service";

export const patientsController = {
  list(_req: Request, res: Response): void {
    const patients = patientsService.findAll();
    res.status(200).json(patients);
  },

  findById(req: Request, res: Response): void {
    const patient = patientsService.findById(String(req.params.id));
    res.status(200).json(patient);
  },

  create(req: Request, res: Response): void {
    const created = patientsService.create(req.body);
    res.status(201).json(created);
  },
};
