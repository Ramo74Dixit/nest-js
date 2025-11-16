import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product } from './schema/product.schema';

@Injectable()
export class ProductsService {
  constructor(
    @InjectModel(Product.name) private productModel: Model<Product>,
  ) {}

  // CREATE
  async create(data): Promise<Product> {
    const product = new this.productModel(data);
    return product.save();
  }

  // READ ALL
  async findAll(): Promise<Product[]> {
    return this.productModel.find().exec();
  }

  // READ ONE
  async findOne(id: string): Promise<Product> {
    const product = await this.productModel.findById(id).exec();

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    return product;
  }

  // UPDATE
  async update(id: string, data): Promise<Product> {
    const updated = await this.productModel
      .findByIdAndUpdate(id, data, { new: true })
      .exec();

    if (!updated) {
      throw new NotFoundException('Product not found');
    }

    return updated;
  }

  // DELETE
  async delete(id: string): Promise<string> {
    const deleted = await this.productModel.findByIdAndDelete(id).exec();

    if (!deleted) {
      throw new NotFoundException('Product not found');
    }

    return `Product ${id} deleted successfully`;
  }
}
