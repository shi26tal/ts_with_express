import express from "express";
import type { Express, Request, Response } from "express";
import cors from "cors";
import { petRouter } from "./routes/pets.routes";

const PORT: number = 8000;
const app: Express = express();

app.use(cors());

app.use('/pets',petRouter)

app.use((req: Request, res: Response<{ message: string }>): void => {
  res.status(404).json({ message: "endpoint not found" });
});

app.listen(PORT, (): void => {
  console.log("listening on port:", PORT);
});

//cors()-cross origin resouse sharing - package that helps our server handle requests coming from another domain
