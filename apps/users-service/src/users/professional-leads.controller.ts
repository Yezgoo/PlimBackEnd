import { Body, Controller, Get, Param, ParseUUIDPipe, Patch, Post } from '@nestjs/common';
import { CreateProfessionalLeadDto } from './dto/create-professional-lead.dto.js';
import { ReviewProfessionalLeadDto } from './dto/review-professional-lead.dto.js';
import { ProfessionalLeadsService } from './professional-leads.service.js';

// Reached through the API gateway. The public website uses POST; the gateway exposes GET only to admins.
@Controller('professional-leads')
export class ProfessionalLeadsController {
  constructor(private readonly leads: ProfessionalLeadsService) {}

  @Post()
  create(@Body() input: CreateProfessionalLeadDto) {
    return this.leads.create(input);
  }

  @Get()
  list() {
    return this.leads.list();
  }

  @Patch(':id/decision')
  review(@Param('id', ParseUUIDPipe) id: string, @Body() input: ReviewProfessionalLeadDto) {
    return this.leads.review(id, input.decision, input.reviewedBy);
  }
}
