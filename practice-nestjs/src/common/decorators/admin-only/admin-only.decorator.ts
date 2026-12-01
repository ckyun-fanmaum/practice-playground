import { applyDecorators, UseGuards } from '@nestjs/common';
import { RolesGuard } from '../../guards/roles/roles.guard.js';
import { Roles } from '../roles/roles.decorator.js';

export function AdminOnly() {
    return applyDecorators(
        UseGuards(RolesGuard),
        Roles(['admin']),
    );
}
