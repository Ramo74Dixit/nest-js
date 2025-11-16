import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Delete,
} from '@nestjs/common';
import { ProductsService } from './products.service';

@Controller('products')
export class ProductsController {
  constructor(private productsService: ProductsService) {}

  // CREATE
  @Post()
  create(@Body() body) {
    return this.productsService.create(body);
  }

  // READ ALL
  @Get()
  getAll() {
    return this.productsService.findAll();
  }

  // READ ONE
  @Get(':id')
  getOne(@Param('id') id: string) {
    return this.productsService.findOne(id);
  }

  // UPDATE
  @Put(':id')
  update(@Param('id') id: string, @Body() body) {
    return this.productsService.update(id, body);
  }

  // DELETE
  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.productsService.delete(id);
  }
}
