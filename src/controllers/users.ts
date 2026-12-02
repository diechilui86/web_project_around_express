import fs from "node:fs/promises";
import path from "node:path";
import type { RequestHandler } from "express";

const usersPath = path.join(import.meta.dirname, "../../data/users.json");

const getUsers: RequestHandler = async (req, res) => {
  try {
    const usersData = await fs.readFile(usersPath, "utf8");
    res.status(200).json(JSON.parse(usersData));
  } catch (error) {
    console.error("Error reading users data:", error);
    res.status(500).json({ message: "Ha ocurrido un error en el servidor" });
  }
};

const getUsersWithId: RequestHandler<{ userId: string }> = async (req, res) => {
  const userId: string = req.params.userId;

  try {
    const usersData = await fs.readFile(usersPath, "utf8");
    const users = JSON.parse(usersData);
    const user = users.find((user: { _id: string }) => user._id === userId);

    if (user) {
      res.status(200).json(user);
    } else {
      res.status(404).json({ message: "ID de usuario no encontrado" });
    }
  } catch (error) {
    console.error("Error reading users data:", error);
    res.status(500).json({ message: "Ha ocurrido un error en el servidor" });
  }
};

export { getUsers, getUsersWithId };
