import { Module } from '@nestjs/common';
import { DatabaseModule } from '../database/database.module.js';
import { EventsModule } from '../events/events.module.js';
import { UsersController } from './users.controller.js';
import { UsersService } from './users.service.js';
import { PrivacyController } from './privacy.controller.js';
import { StorageModule } from '../storage/storage.module.js';
import { Auth0ErasureService } from './auth0-erasure.service.js';
import { AddressesController } from './addresses.controller.js';
import { AddressesService } from './addresses.service.js';
import { ProfessionalLeadsController } from './professional-leads.controller.js';
import { ProfessionalLeadsService } from './professional-leads.service.js';

@Module({
  imports: [DatabaseModule, EventsModule, StorageModule],
  controllers: [UsersController, PrivacyController, AddressesController, ProfessionalLeadsController],
  providers: [UsersService, Auth0ErasureService, AddressesService, ProfessionalLeadsService],
})
export class UsersModule {}
