import fs from "node:fs/promises";
import path from "node:path";
import type { RequestHandler } from "express";

const cardsPath = path.join(import.meta.dirname, "../../data/cards.json");

const getCards: RequestHandler = async (req, res) => {
  try {
    const cardsData = await fs.readFile(cardsPath, "utf8");
    res.status(200).json(JSON.parse(cardsData));
  } catch (error) {
    console.error("Error reading cards data:", error);
    res.status(500).json({ message: "Ha ocurrido un error en el servidor" });
  }
};

export { getCards };
