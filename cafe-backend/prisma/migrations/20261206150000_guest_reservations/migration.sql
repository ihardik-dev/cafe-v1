ALTER TABLE "Reservation"
  ALTER COLUMN "userId" DROP NOT NULL,
  ADD COLUMN "guestName" VARCHAR(100),
  ADD COLUMN "guestEmail" VARCHAR(254);

CREATE UNIQUE INDEX "Reservation_guestEmail_reservationDateTime_confirmed_key"
ON "Reservation" ("guestEmail", "reservationDateTime")
WHERE "userId" IS NULL AND "status" = 'CONFIRMED';
