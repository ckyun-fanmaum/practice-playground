import { RequestTimingInterceptor } from './request-timing.interceptor.js';

describe('RequestTimingInterceptor', () => {
  it('should be defined', () => {
    expect(new RequestTimingInterceptor()).toBeDefined();
  });
});
