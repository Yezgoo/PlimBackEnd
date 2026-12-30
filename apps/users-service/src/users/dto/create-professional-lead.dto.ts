import { ArrayMaxSize, Equals, IsArray, IsEmail, IsIn, IsOptional, IsPhoneNumber, IsString, MaxLength, MinLength } from 'class-validator';
import { IsNif } from '../../professionals/nif.js';

export class CreateProfessionalLeadDto {
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  name!: string;

  @IsEmail()
  @MaxLength(254)
  email!: string;

  @IsOptional()
  @IsPhoneNumber()
  phone?: string;

  @IsNif()
  nif!: string;

  @Equals(true)
  activityRegistered!: boolean;

  @IsOptional()
  @IsString()
  @MaxLength(120)
  businessName?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1000)
  bio?: string;

  @IsOptional()
  @IsArray()
  @ArrayMaxSize(20)
  @IsString({ each: true })
  @MaxLength(100, { each: true })
  services!: string[];

  @IsOptional()
  @IsArray()
  @ArrayMaxSize(20)
  @IsString({ each: true })
  @MaxLength(100, { each: true })
  municipalities!: string[];

  @IsOptional()
  @IsIn(['weekdays', 'weekends', 'flexible'])
  availability?: string;

  @Equals(true)
  privacyAccepted!: boolean;

  @Equals('2026-11-v1')
  privacyVersion!: string;

  // Hidden honeypot. Real users leave it empty; bots that fill it get an accepted response without a DB write.
  @IsOptional()
  @IsString()
  @MaxLength(200)
  companyWebsite?: string;
}
