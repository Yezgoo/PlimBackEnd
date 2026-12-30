CREATE TYPE "ProfessionalLeadStatus" AS ENUM ('pending', 'accepted', 'rejected');

CREATE TABLE "professional_leads" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT,
    "nif" TEXT NOT NULL,
    "activity_registered" BOOLEAN NOT NULL,
    "business_name" TEXT,
    "bio" TEXT,
    "services" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
    "municipalities" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
    "availability" TEXT,
    "privacy_version" TEXT NOT NULL,
    "status" "ProfessionalLeadStatus" NOT NULL DEFAULT 'pending',
    "reviewed_at" TIMESTAMP(3),
    "reviewed_by" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "professional_leads_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "professional_leads_created_at_idx" ON "professional_leads"("created_at");
CREATE INDEX "professional_leads_email_idx" ON "professional_leads"("email");
