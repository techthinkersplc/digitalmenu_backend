import { AppDataSource } from '../../config/data-source'
import { Category } from '../../models/category.entity'

const repo = AppDataSource.getRepository(Category)

export const CategoriesService = {

  getAll: () =>
    repo.find({ order: { name: 'ASC' } }),

  async getOne(id: string) {
    return await repo.findOneBy({ id });
  },

  async create(data: { name: string }) {
    const cat = repo.create(data)
    return repo.save(cat)
  },

  async update(id: string, data: { name: string }) {
    await repo.update(id, data)
    // You can now use the new getOne method here if you prefer
    return repo.findOneOrFail({ where: { id } })
  },

  delete: (id: string) =>
    repo.delete(id),
}