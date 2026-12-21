import "dotenv/config";
import express from "express";
import fs from "node:fs";
import YAML from "yaml";
import swaggerUi from "swagger-ui-express";

const app = express();

app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
  });
});

const openapiPath = new URL(
  "../docs/openapi.yaml",
  import.meta.url
);

const openapi = YAML.parse(
  fs.readFileSync(openapiPath, "utf8")
);

app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(openapi)
);

const port = Number(process.env.PORT || 3000);

app.listen(port, "0.0.0.0", () => {
  console.log(`API disponível em http://localhost:${port}`);
});