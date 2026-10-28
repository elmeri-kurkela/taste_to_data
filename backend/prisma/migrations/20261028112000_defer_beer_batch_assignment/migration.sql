ALTER TABLE "tasting_session" DROP CONSTRAINT "tasting_session_batch_id_fkey";
ALTER TABLE "tasting_session" DROP CONSTRAINT "tasting_session_beer_id_fkey";

ALTER TABLE "tasting_session"
  ALTER COLUMN "glass" TYPE VARCHAR(1) USING "glass"::text,
  ALTER COLUMN "batch_id" DROP NOT NULL,
  ALTER COLUMN "beer_id" DROP NOT NULL;

ALTER TABLE "tasting_session"
  ADD CONSTRAINT "tasting_session_batch_id_fkey"
  FOREIGN KEY ("batch_id") REFERENCES "batch"("batch_id")
  ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "tasting_session"
  ADD CONSTRAINT "tasting_session_beer_id_fkey"
  FOREIGN KEY ("beer_id") REFERENCES "beer"("beer_id")
  ON DELETE RESTRICT ON UPDATE CASCADE;
