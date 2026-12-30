import { IsIn, IsString, MaxLength } from 'class-validator';

export class ReviewProfessionalLeadDto {
  @IsIn(['accepted', 'rejected'])
  decision!: 'accepted' | 'rejected';

  @IsString()
  @MaxLength(200)
  reviewedBy!: string;
}
