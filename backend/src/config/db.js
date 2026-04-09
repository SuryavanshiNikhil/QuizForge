import express from "express";
import cors from "cors";
import routes from "./routes/index.js"; // adjust if needed

export const app = express();

/* ---------- CORS CONFIG ---------- */
app.use(cors({
  origin: [
    "http://localhost:4200",
    "https://quizforge-257bd.web.app"
  ],
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

/* ---------- Middleware ---------- */
app.use(express.json());

/* ---------- Routes ---------- */
app.use("/api", routes);