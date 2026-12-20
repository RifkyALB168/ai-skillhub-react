CREATE TYPE "SkillPriority" AS ENUM ('low', 'medium', 'high');

ALTER TABLE "Skill" ADD COLUMN "priority" "SkillPriority" NOT NULL DEFAULT 'medium';
