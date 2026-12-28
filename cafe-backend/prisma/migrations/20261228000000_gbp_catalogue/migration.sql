CREATE TYPE "Currency" AS ENUM ('GBP', 'INR');

-- Existing rows were priced in INR. New menu items and orders use GBP.
ALTER TABLE "MenuItem" ADD COLUMN "currency" "Currency" NOT NULL DEFAULT 'INR';
ALTER TABLE "Order" ADD COLUMN "currency" "Currency" NOT NULL DEFAULT 'INR';
ALTER TABLE "MenuItem" ALTER COLUMN "currency" SET DEFAULT 'GBP';
ALTER TABLE "Order" ALTER COLUMN "currency" SET DEFAULT 'GBP';
