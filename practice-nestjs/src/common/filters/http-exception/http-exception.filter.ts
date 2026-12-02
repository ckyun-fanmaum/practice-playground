import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
} from '@nestjs/common';
import type { Request, Response } from 'express';

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter<HttpException> {
  catch(exception: HttpException, host: ArgumentsHost): void {
    const context = host.switchToHttp();

    const response = context.getResponse<Response>();
    const request = context.getRequest<Request>();
    const status = exception.getStatus();

    const timestamp = new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString();

    response.status(status).json({
      statusCode: status,
      message: exception.message,
      path: request.originalUrl,
      timestamp: timestamp,
    });
  }
}
