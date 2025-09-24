import express, { Request, Response, NextFunction } from "express";
import { generateText } from "../utils/openai";

const router = express.Router();

// Explicitly type the function signature to resolve TypeScript errors
router.post(
  "/generate",
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { prompt } = req.body;

      if (!prompt) {
        res.status(400).json({ error: "Prompt is required" });
        return; // Ensure no further execution
      }

      const result = await generateText(prompt);
      res.status(200).json({ result });
    } catch (error) {
      next(error); // Forward error to the error-handling middleware
    }
  },
);

export default router;
