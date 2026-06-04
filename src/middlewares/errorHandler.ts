import { Request, Response, NextFunction } from 'express'
import { EntityNotFoundError } from 'typeorm'

export const errorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  console.error(err.message)

  if (err instanceof EntityNotFoundError)
    return res.status(404).json({ error: 'Not found' })

  const status =
    err.message.includes('Invalid credentials') ? 401 : 500

  res.status(status).json({ error: err.message })
}