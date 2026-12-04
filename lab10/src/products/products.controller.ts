import { Controller, Get, Post, Delete, Param, Body, UseGuards } from '@nestjs/common';
import { ProductsService } from './products.service';
import { Product } from './product.model';
import { AuthGuard } from '../common/guards/auth/auth.guard';
import { PositiveIntPipe } from '../common/pipes/positive-int/positive-int.pipe';

@Controller('products')
export class ProductsController {
  constructor(private productsService: ProductsService) {}

  @Get()
  getAllProducts() {
    console.log('[5. Controller] Executing ProductsController.getAllProducts');
    return this.productsService.getAllProducts();
  }

  @Get(':id')
  getProduct(@Param('id', PositiveIntPipe) id: number) {
    console.log(`[5. Controller] Executing ProductsController.getProduct(${id})`);
    return this.productsService.getProduct(id);
  }

  @Post()
  @UseGuards(AuthGuard)
  addProduct(@Body() data: Omit<Product, 'id'>) {
    console.log('[5. Controller] Executing ProductsController.addProduct');
    return this.productsService.addProduct(data);
  }

  @Delete(':id')
  @UseGuards(AuthGuard)
  deleteProduct(@Param('id', PositiveIntPipe) id: number) {
    console.log(`[5. Controller] Executing ProductsController.deleteProduct(${id})`);
    return this.productsService.deleteProduct(id);
  }
}