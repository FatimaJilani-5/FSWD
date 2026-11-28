import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';

@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    console.log('[2. Guard] Checking x-api-key header...');
    const request = context.switchToHttp().getRequest();
    const apiKey = request.headers['x-api-key'];

    if (apiKey !== 'secret-store-key') {
      throw new UnauthorizedException('Access denied: Provide header x-api-key: secret-store-key');
    }
    return true;
  }
}