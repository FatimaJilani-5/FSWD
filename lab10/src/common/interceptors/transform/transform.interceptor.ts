import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map, tap } from 'rxjs/operators';

@Injectable()
export class TransformInterceptor<T> implements NestInterceptor<T, any> {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    console.log('[3. Interceptor - Pre] Request entering controller pipeline');
    const start = Date.now();

    return next.handle().pipe(
      tap(() => console.log(`[6. Interceptor - Post] Response sent in ${Date.now() - start}ms`)),
      map((data) => ({
        success: true,
        timestamp: new Date().toISOString(),
        data,
      })),
    );
  }
}