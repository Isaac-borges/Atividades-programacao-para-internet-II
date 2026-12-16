import express from "express";
import { medicationRouter } from "./routes/medication.routes";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

app.get("/api/health", (_request, response) => {
  response.json({ status: "ok" });
});

app.use("/api/medications", medicationRouter);

app.listen(PORT, () => {
  console.log(
    `Painel de Medicacao no ar em http://localhost:${PORT}`
  );
});
