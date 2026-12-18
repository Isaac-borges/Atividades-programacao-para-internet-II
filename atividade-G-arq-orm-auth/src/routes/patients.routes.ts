/** Rotas de Patient — método, caminho, middlewares e controller.
 * TODO AUTH-7: aplicar a matriz de permissões.
 */
import { Router } from "express";
import type { createPatientsController } from "../controllers/patients.controller";
import { validate } from "../middlewares/validate";
import { uploadPhoto } from "../middlewares/upload";
import { createPatientSchema } from "../validation/patients.schemas";

export function createPatientsRouter(controller: ReturnType<typeof createPatientsController>) {
  const router = Router();
  router.get("/", controller.list);
  router.get("/:id", controller.getById);
  router.post("/", validate(createPatientSchema), controller.create);
  router.post("/:id/photo", uploadPhoto.single("photo"), controller.uploadPhoto);
  return router;
}
