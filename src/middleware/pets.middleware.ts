//middleware feature - check id path parameter, is it a number? , id not return 400 with message , if number call next()

import type { Request, Response, NextFunction } from "express";
import { Pet } from "../data/pets";

export const validateNumericId = (
    req: Request<{id:string}>, 
    res: Response<{message:string}>, 
    next: NextFunction
) => {
  const { id } = req.params;
  if (!/^\d+$/.test(id)) {
    res.status(400).json({ 
        message: "Pet ID must be a number" 
    });
  } else {
    next();
  }
};

export const pleaseAuth = (
    req:Request<{},unknown,{},{password?:string}>,
    res:Response<{message:string}>,
    next:NextFunction
) => {
    const {password} = req.query

    if(password === 'please'){
        next()
    } else{
        res.status(404).json({
            message:'unauthorized error'
        })
    }
}
