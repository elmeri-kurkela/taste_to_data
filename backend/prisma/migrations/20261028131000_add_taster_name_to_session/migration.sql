ALTER TABLE "tasting_session"
  ADD COLUMN "taster_name" VARCHAR(100);

UPDATE "tasting_session" AS session
SET "taster_name" = taster."taster_name"
FROM "taster" AS taster
WHERE session."taster_id" = taster."taster_id";

ALTER TABLE "tasting_session"
  ALTER COLUMN "taster_name" SET NOT NULL;
