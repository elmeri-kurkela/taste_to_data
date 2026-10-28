ALTER TABLE "tasting_session"
  ADD COLUMN "session_code" VARCHAR(8);

UPDATE "tasting_session"
SET "session_code" = TO_CHAR("date_record", 'DDMMYYYY');

ALTER TABLE "tasting_session"
  ALTER COLUMN "session_code" SET NOT NULL;

CREATE INDEX "tasting_session_session_code_idx"
  ON "tasting_session"("session_code");
