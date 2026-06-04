import { Request, Response, NextFunction } from 'express'
import { CategoriesService } from './category.service'

export const getAll = async (req: Request, res: Response, next: NextFunction) => {
  try { 
    res.json(await CategoriesService.getAll()) 
  } catch (err) { next(err) }
}
// --- ADD THIS METHOD ---
export const getOne = async (req: Request<{ id: string }>, res: Response, next: NextFunction) => {
  try {
    const category = await CategoriesService.getOne(req.params.id);
    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }
    res.json(category);
  } catch (err) { next(err) }
}

export const create = async (req: Request, res: Response, next: NextFunction) => {
  try { 
    res.status(201).json(await CategoriesService.create(req.body)) 
  } catch (err) { next(err) }
}

export const update = async (req: Request<{ id: string }>, res: Response, next: NextFunction) => {
  try { 
    const result = await CategoriesService.update(req.params.id, req.body)
    res.json(result) 
  } catch (err) { next(err) }
}
export const remove = async (req: Request<{ id: string }>, res: Response, next: NextFunction) => {
  try { 
    await CategoriesService.delete(req.params.id)
    res.status(204).send() 
  } catch (err) { next(err) }
}