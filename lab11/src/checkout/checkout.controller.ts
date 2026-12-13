import { Controller, Get, Post, Param, Body, UseGuards } from '@nestjs/common';
import { CheckoutService } from './checkout.service';
import { Order } from './checkout.model';
import { AuthGuard } from '../common/guards/auth/auth.guard';
import { PositiveIntPipe } from '../common/pipes/positive-int/positive-int.pipe';

@Controller('checkout')
@UseGuards(AuthGuard)
export class CheckoutController {
  constructor(private checkoutService: CheckoutService) {}

  @Get('orders')
  getOrders() {
    console.log('[5. Controller] Executing CheckoutController.getOrders');
    return this.checkoutService.getOrders();
  }

  @Get('orders/:id')
  getOrder(@Param('id', PositiveIntPipe) id: number) {
    console.log(`[5. Controller] Executing CheckoutController.getOrder(${id})`);
    return this.checkoutService.getOrder(id);
  }

  @Post()
  placeOrder(@Body() data: Omit<Order, 'id'>) {
    console.log('[5. Controller] Executing CheckoutController.placeOrder');
    return this.checkoutService.placeOrder(data);
  }
}