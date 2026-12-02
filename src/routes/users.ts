import { Router } from "express";
import { getUsers, getUsersWithId } from "../controllers/users.js";

const usersRouter = Router();

usersRouter.get("/", getUsers);
usersRouter.get("/:userId", getUsersWithId);

export { usersRouter };
