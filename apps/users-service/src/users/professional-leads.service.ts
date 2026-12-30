import { Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service.js';
import { ProfessionalLeadStatus } from '../generated/prisma/client.js';
import { CreateProfessionalLeadDto } from './dto/create-professional-lead.dto.js';

@Injectable()
export class ProfessionalLeadsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(input: CreateProfessionalLeadDto) {
    if (input.companyWebsite?.trim()) return { accepted: true };
    await this.prisma.professionalLead.create({
      data: {
        name: input.name.trim(),
        email: input.email.trim().toLowerCase(),
        phone: input.phone?.trim() || null,
        nif: input.nif || null,
        activityRegistered: input.activityRegistered ?? null,
        businessName: input.businessName?.trim() || null,
        bio: input.bio?.trim() || null,
        services: input.services ?? [],
        municipalities: input.municipalities ?? [],
        availability: input.availability ?? null,
        privacyVersion: input.privacyVersion,
      },
    });
    return { accepted: true };
  }

  list() {
    return this.prisma.professionalLead.findMany({ orderBy: { createdAt: 'desc' }, take: 100 });
  }

  review(id: string, decision: 'accepted' | 'rejected', reviewedBy: string) {
    return this.prisma.professionalLead.update({
      where: { id },
      data: { status: decision === 'accepted' ? ProfessionalLeadStatus.accepted : ProfessionalLeadStatus.rejected, reviewedAt: new Date(), reviewedBy },
    });
  }
}
