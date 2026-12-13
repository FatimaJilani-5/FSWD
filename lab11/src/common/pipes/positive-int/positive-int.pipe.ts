import { PipeTransform, Injectable, BadRequestException } from '@nestjs/common';

@Injectable()
export class PositiveIntPipe implements PipeTransform<any, number> {
  transform(value: any): number {
    console.log(`[4. Pipe] Validating ID parameter: "${value}"`);
    const val = Number(value);

    if (!Number.isInteger(val) || val <= 0) {
      throw new BadRequestException('Validation failed: ID must be a positive integer');
    }

    return val;
  }
}