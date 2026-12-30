import { Body, Controller, Post } from '@nestjs/common';
import { Public } from '../auth/public.decorator.js';
import { UsersClient } from './users.client.js';

@Public()
@Controller('professional-registration')
export class PublicProfessionalRegistrationController {
  constructor(private readonly users: UsersClient) {}

  @Post()
  create(@Body() input: {
    name: string;
    email: string;
    phone?: string;
    nif: string;
    activityRegistered: boolean;
    businessName?: string;
    bio?: string;
    privacyAccepted: boolean;
    privacyVersion: string;
    companyWebsite?: string;
  }) {
    return this.users.createProfessionalLead(input);
  }
}
