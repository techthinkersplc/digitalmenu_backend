import { Router } from 'express'
import * as ctrl from './food.controller'
import { upload } from '../../middlewares/upload'

export const foodsRouter = Router()
 //1. PUBLIC ROUTES
 // These can be accessed via /api/menu OR /api/admin/food

foodsRouter.get('/',    ctrl.getAll)
foodsRouter.get('/:id', ctrl.getOne)

 //2. PROTECTED ROUTES (WRITE/DELETE)

foodsRouter.post('/', upload.single('image'), ctrl.create)
foodsRouter.put('/:id', upload.single('image'), ctrl.update)
foodsRouter.delete('/:id', ctrl.remove)