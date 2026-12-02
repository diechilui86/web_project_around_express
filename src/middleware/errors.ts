import type {
  Request,
  Response,
  NextFunction,
} from "express";

const handleError = (
  error: unknown,
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  if (res.headersSent) {
    next(error);
    return;
  }

  const status =
    typeof error === "object" && error !== null && "status" in error
      ? error.status
      : undefined;

  if (status === 400) {
    res.status(400).json({ message: "Solicitud inválida" });
    return;
  }

  res.status(500).json({ message: "Ha ocurrido un error en el servidor" });
};

export default handleError;
