import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ProductsService {
  constructor(private readonly prisma: PrismaService) {}

  getAllProducts() {
    return this.prisma.product.findMany({
      include: { reviews: true },
    });
  }

  async getProduct(id: number) {
    const product = await this.prisma.product.findUnique({
      where: { id },
      include: { reviews: true },
    });

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    return product;
  }

  addProduct(data: any) {
    return this.prisma.product.create({
      data,
    });
  }

  async deleteProduct(id: number) {
    await this.getProduct(id);
    return this.prisma.product.delete({
      where: { id },
    });
  }
}