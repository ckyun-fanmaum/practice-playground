import { UserIdGuard } from './user-id.guard.js';

describe('UserIdGuard', () => {
  it('should be defined', () => {
    expect(new UserIdGuard()).toBeDefined();
  });
});
