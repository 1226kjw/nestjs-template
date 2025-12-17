import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  HttpException,
  Injectable,
  Logger,
  NestInterceptor,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { catchError, Observable, tap } from 'rxjs';
import { LOG_ACCESS_KEY } from '../decorators/log-access.decorator';

@Injectable()
export class AccessLoggerInterceptor implements NestInterceptor {
  private readonly logger = new Logger('AccessLog');

  constructor(private reflector: Reflector) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const shouldLog = this.reflector.getAllAndOverride<boolean>(LOG_ACCESS_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (!shouldLog) {
      return next.handle();
    }

    const req = context.switchToHttp().getRequest();
    const { method, originalUrl, ip, user } = req;
    const address = user?.address ?? 'address not provided';

    const now = Date.now();
    return next.handle().pipe(
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      tap((response) => {
        const duration = Date.now() - now;
        this.logger.log(`[${address}] ${method} ${originalUrl} - ${duration}ms - ${ip}`);
      }),
      catchError((error) => {
        const duration = Date.now() - now;
        if (error instanceof UnauthorizedException || error instanceof BadRequestException) {
          this.logger.warn(
            `[${address}] ${method} ${originalUrl} - ${duration}ms - ${ip} - ${error.message}`
          );
        } else if (error instanceof HttpException) {
          this.logger.error(
            `[${address}] ${method} ${originalUrl} - ${duration}ms - ${ip} - ${error.message}`
          );
        } else {
          this.logger.error(
            `[${address}] ${method} ${originalUrl} - ${duration}ms - ${ip} - Unexpected error`,
            error.stack
          );
        }
        throw error;
      })
    );
  }
}
