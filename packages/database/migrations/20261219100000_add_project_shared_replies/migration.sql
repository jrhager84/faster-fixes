-- AlterTable
ALTER TABLE "project" ADD COLUMN     "sharedRepliesSince" TIMESTAMP(3);

-- AlterTable
ALTER TABLE "comment" ADD COLUMN     "participantsPending" BOOLEAN NOT NULL DEFAULT false;
