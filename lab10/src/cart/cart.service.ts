import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CartService {
  constructor(private readonly prisma: PrismaService) {}

  getCart() {
    return this.prisma.cartItem.findMany({
      include: { product: true },
    });
  }

  async addToCart(item: Prisma.CartItemUncheckedCreateInput) {
    const qty = item.quantity ?? 1;

    await this.prisma.cartItem.upsert({
      where: { productId: item.productId },
      update: {
        quantity: { increment: qty },
      },
      create: {
        productId: item.productId,
        quantity: qty,
        price: item.price,
      },
    });

    return this.getCart();
  }

  async removeFromCart(productId: number) {
    await this.prisma.cartItem.deleteMany({
      where: { productId },
    });

    return this.getCart();
  }

  async getTotal() {
    const cart = await this.prisma.cartItem.findMany();
    return cart.reduce(
      (total, item) => total + item.price * item.quantity,
      0,
    );
  }
}