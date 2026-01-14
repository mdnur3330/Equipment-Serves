/*
  Warnings:

  - The `metadata` column on the `Equipment` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "Equipment" DROP COLUMN "metadata",
ADD COLUMN     "metadata" JSONB;

-- CreateTable
CREATE TABLE "Usagelog" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "equipmentId" TEXT NOT NULL,
    "startime" TIMESTAMP(3) NOT NULL,
    "endTime" TIMESTAMP(3),
    "purpose" TEXT NOT NULL,
    "notes" TEXT,

    CONSTRAINT "Usagelog_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Usagelog" ADD CONSTRAINT "Usagelog_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Usagelog" ADD CONSTRAINT "Usagelog_equipmentId_fkey" FOREIGN KEY ("equipmentId") REFERENCES "Equipment"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
