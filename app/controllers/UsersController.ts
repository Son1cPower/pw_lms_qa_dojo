import type { APIResponse } from '@playwright/test';
import { BaseController } from './BaseController';

export class UsersController extends BaseController {
  delete(userId: string): Promise<APIResponse> {
    return super.delete(`/api/users/${userId}`);
  }
}
