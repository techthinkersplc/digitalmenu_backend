import { Router } from 'express'
import { login, changePassword } from './auth.controller'
import { authenticate } from '../../middlewares/authenticate' // Adjust this path if it's in a different folder

export const authRouter = Router()

// Public Endpoint
authRouter.post('/login', login)

// Protected Endpoint (Monitored by the security middleware layer first)
authRouter.post('/change-password', authenticate, changePassword)