import { DeepPartial } from 'typeorm'
import { AppDataSource } from '../../config/data-source'
import { Food } from '../../models/food.entity'
import fs from 'fs'
import path from 'path'

const repo = AppDataSource.getRepository(Food)

export const FoodsService = {

  async getAll() {
    return await repo.find({ 
      order: { name: 'ASC' },
      relations: ['category'] 
    })
  },

 
  async getById(id: string) {
    // Using findOne instead of findOneOrFail for more controlled error handling in controllers
    return await repo.findOne({ 
      where: { id },
      relations: ['category'] 
    })
  },

  async create(data: DeepPartial<Food>) {
    // TypeORM repo.create() will handle the ingredients array 
    // as long as your Food entity defines it as text[] or simple-array
    const food = repo.create(data)
    const savedFood = await repo.save(food)
    
    return await this.getById(savedFood.id)
  },

  
  async update(id: string, data: DeepPartial<Food>) {
    const food = await repo.findOneOrFail({ where: { id } })
    
    // 1. Image Cleanup Logic
    // Only delete if the new imageUrl is different and not null
    if (data.imageUrl && food.imageUrl && data.imageUrl !== food.imageUrl) {
      // Ensure we don't delete the placeholder or a URL we still need
      const oldPath = path.join(process.cwd(), food.imageUrl)
      if (fs.existsSync(oldPath)) {
        try {
          fs.unlinkSync(oldPath)
        } catch (err) {
          console.error("Failed to delete old image file:", err)
        }
      }
    }

    // 2. Ingredients Logic
    // If ingredients are passed in data, ensure they overwrite the old ones
    if (data.ingredients) {
      food.ingredients = data.ingredients as string[];
    }

    // Merge new data into existing entity
    repo.merge(food, data)
    const updatedFood = await repo.save(food)
    
    return await this.getById(updatedFood.id)
  },

  /**
   * Delete a food record and its image
   */
  async delete(id: string) {
    const food = await repo.findOneOrFail({ where: { id } })
    
    if (food.imageUrl) {
      const filePath = path.join(process.cwd(), food.imageUrl)
      if (fs.existsSync(filePath)) {
        try {
          fs.unlinkSync(filePath)
        } catch (err) {
          console.error("Failed to delete image file during record removal:", err)
        }
      }
    }

    await repo.remove(food)
    return { success: true }
  },
}