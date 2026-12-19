import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CheckoutService {
  constructor(private readonly prisma: PrismaService) {}

  getOrders() {
    return this.prisma.order.findMany();
  }

 placeOrder(data: any) {
    return this.prisma.order.create({
      data: {
        customerName: data.customerName,
        customerEmail: data.customerEmail,
        address: data.address,
        totalAmount: Number(data.totalAmount ?? data.total ?? 0),
      },
    });
  }

  async getOrder(id: number) {
    const order = await this.prisma.order.findUnique({
      where: { id },
    });

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    return order;
  }
}