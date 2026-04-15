import { Request, Response } from "express";

export const logiUser= async (req: Request, res: Response) => {
    res.json(req.body);

}