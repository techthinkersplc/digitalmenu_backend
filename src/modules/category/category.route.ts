import { Router } from 'express'
import * as ctrl from './category.controller'
import { authenticate } from '../../middlewares/authenticate'

export const categoriesRouter = Router()

// 🌍 PUBLIC ROUTES: Anyone (including public customers) can view categories
categoriesRouter.get('/',     ctrl.getAll)
categoriesRouter.get('/:id',  ctrl.getOne)

// 🔐 PROTECTED ADMIN ROUTES: Only logged-in admins can modify categories
categoriesRouter.post('/',    authenticate, ctrl.create)
categoriesRouter.put('/:id',   authenticate, ctrl.update)
categoriesRouter.delete('/:id', authenticate, ctrl.remove)