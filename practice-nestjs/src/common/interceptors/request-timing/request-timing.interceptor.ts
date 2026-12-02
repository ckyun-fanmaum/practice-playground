import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { GqlContextType, GqlExecutionContext } from '@nestjs/graphql';
import { Request } from 'express';
import { catchError, finalize, Observable, tap, throwError } from 'rxjs';

@Injectable()
export class RequestTimingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request =
      context.getType<GqlContextType>() === 'graphql'
        ? GqlExecutionContext.create(context).getContext<{ req: Request }>().req
        : context.switchToHttp().getRequest<Request>();

    const startedAt = Date.now();

    return next.handle().pipe(
      tap(() => {
        const currentTime = new Date(
          Date.now() + 9 * 60 * 60 * 1000,
        ).toISOString();
        console.log('[Interceptor 1]');
        console.log(`${request.method} ${request.originalUrl} ${currentTime}`);
      }),

      catchError((error: unknown) => {
        console.error(`${request.method} ${request.originalUrl}`, error);
        return throwError(() => error);
      }),

      finalize(() => {
        const currentTime = new Date(
          Date.now() + 9 * 60 * 60 * 1000,
        ).toISOString();
        const elapsedTime = Date.now() - startedAt;

        console.log(`elapsed: ${elapsedTime}ms`);
      }),
    );
  }
}
