import { Body, Controller, Get, Param, Patch } from '@nestjs/common';
import type { JWTPayload } from 'jose';
import { CurrentUser } from '../auth/current-user.decorator.js';
import { ADMIN_ACCESS, RequirePermissions } from '../auth/permissions.decorator.js';
import { UsersClient } from '../users/users.client.js';

@Controller('admin/professional-leads')
@RequirePermissions(ADMIN_ACCESS)
export class AdminProfessionalLeadsController {
  constructor(private readonly users: UsersClient) {}

  @Get()
  list() {
    return this.users.adminListProfessionalLeads();
  }

  @Patch(':id/decision')
  review(@CurrentUser() admin: JWTPayload, @Param('id') id: string, @Body() input: { decision: 'accepted' | 'rejected' }) {
    return this.users.adminReviewProfessionalLead(id, admin.sub!, input.decision);
  }
}
