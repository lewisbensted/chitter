import express, { NextFunction, Request, Response } from "express";

export const logoutHandler = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (!req.session.user) return res.sendStatus(204);
  req.session.destroy((error: unknown) => {
    if (error) {
      console.error("Error logging out:");
      return next(error);
    }
    Object.keys(req.cookies).forEach((key) => {
      res.clearCookie(key);
    });
    res.sendStatus(204);
  });
};

export default () => {
  const router = express.Router();
  router.delete("/", logoutHandler);
  return router;
};
