import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ReviewsService {
  constructor(private readonly prisma: PrismaService) {}

  getReviews() {
    return this.prisma.review.findMany({
      include: { product: true },
    });
  }

  addReview(data: any) {
    return this.prisma.review.create({
      data,
    });
  }
}