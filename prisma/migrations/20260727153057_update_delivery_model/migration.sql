/*
  Warnings:

  - You are about to drop the column `country` on the `Delivery` table. All the data in the column will be lost.
  - Added the required column `customerId` to the `Delivery` table without a default value. This is not possible if the table is not empty.
  - Added the required column `postalCode` to the `Delivery` table without a default value. This is not possible if the table is not empty.
  - Added the required column `status` to the `Delivery` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "DeliveryStatus" AS ENUM ('PENDING', 'SHIPPED', 'DELIVERED', 'CANCELLED');

-- AlterTable
ALTER TABLE "Delivery" DROP COLUMN "country",
ADD COLUMN     "customerId" TEXT NOT NULL,
ADD COLUMN     "postalCode" TEXT NOT NULL,
ADD COLUMN     "status" "DeliveryStatus" NOT NULL;

-- CreateIndex
CREATE INDEX "Delivery_customerId_idx" ON "Delivery"("customerId");

-- AddForeignKey
ALTER TABLE "Delivery" ADD CONSTRAINT "Delivery_customerId_fkey" FOREIGN KEY ("customerId") REFERENCES "Customer"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
