import { Request, Response, NextFunction } from 'express';
import { FoodsService } from './food.service';

/**
 * Helper function to handle data cleaning for Multi-part Form Data
 * This ensures the database receives correct types (Numbers and Arrays)
 */
const transformFoodData = (body: any, file?: Express.Multer.File) => {
  const transformed = { ...body };

  // 1. Handle Price (Ensure it is a Number)
  if (transformed.price) {
    transformed.price = Number(transformed.price);
  }

  // 2. Handle Ingredients (Ensure it is a real Array)
  if (transformed.ingredients) {
    if (typeof transformed.ingredients === 'string') {
      try {
        // Attempt to parse if it's stringified JSON: '["a", "b"]'
        transformed.ingredients = JSON.parse(transformed.ingredients);
      } catch (e) {
        // Fallback: If it's a simple comma list: 'a, b'
        transformed.ingredients = transformed.ingredients
          .split(',')
          .map((item: string) => item.trim())
          .filter((item: string) => item !== "");
      }
    }
  } else {
    transformed.ingredients = []; // Default to empty array if missing
  }

  // 3. Handle Image URL
  if (file) {
    transformed.imageUrl = `/uploads/${file.filename}`;
  }

  return transformed;
};

// --- CONTROLLER METHODS ---

export const getAll = async (req: Request, res: Response, next: NextFunction) => {
  try { 
    res.json(await FoodsService.getAll()); 
  } catch (err) { next(err); }
};

export const getOne = async (req: Request<{ id: string }>, res: Response, next: NextFunction) => {
  try { 
    const food = await FoodsService.getById(req.params.id);
    if (!food) {
      return res.status(404).json({ message: "Food item not found" });
    }
    res.json(food); 
  } catch (err) { next(err); }
};

export const create = async (req: Request, res: Response, next: NextFunction) => {
  try { 
    // Clean the data before sending to service
    const data = transformFoodData(req.body, req.file);
    
    const newFood = await FoodsService.create(data);
    res.status(201).json(newFood); 
  } catch (err) { 
    console.error("Backend Create Error:", err);
    next(err); 
  }
};

export const update = async (req: Request<{ id: string }>, res: Response, next: NextFunction) => {
  try { 
    // Clean the data before sending to service
    const data = transformFoodData(req.body, req.file);
    
    const updatedFood = await FoodsService.update(req.params.id, data);
    res.json(updatedFood); 
  } catch (err) { 
    console.error("Backend Update Error:", err);
    next(err); 
  }
};

export const remove = async (req: Request<{ id: string }>, res: Response, next: NextFunction) => {
  try { 
    await FoodsService.delete(req.params.id);
    res.status(200).json({
      message: "Food item successfully deleted"
    });
  } catch (err) { next(err); }
};