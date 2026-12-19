import { AuthGuard } from '../common/guards/auth/auth.guard';
import { PositiveIntPipe } from '../common/pipes/positive-int/positive-int.pipe';

export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  category: string;
  image: string;
  stock: number;
}