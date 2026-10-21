-- CreateTable
CREATE TABLE "taster" (
    "taster_id" SERIAL NOT NULL,
    "taster_name" VARCHAR(100) NOT NULL,

    CONSTRAINT "taster_pkey" PRIMARY KEY ("taster_id")
);

-- CreateTable
CREATE TABLE "batch" (
    "batch_id" SERIAL NOT NULL,
    "brewing_date" DATE,

    CONSTRAINT "batch_pkey" PRIMARY KEY ("batch_id")
);

-- CreateTable
CREATE TABLE "beer" (
    "beer_id" SERIAL NOT NULL,
    "beer_name" VARCHAR(100) NOT NULL,

    CONSTRAINT "beer_pkey" PRIMARY KEY ("beer_id")
);

-- CreateTable
CREATE TABLE "tasting_session" (
    "session_id" SERIAL NOT NULL,
    "glass" INTEGER,
    "date_record" DATE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "taster_id" INTEGER NOT NULL,
    "batch_id" INTEGER NOT NULL,
    "beer_id" INTEGER NOT NULL,

    CONSTRAINT "tasting_session_pkey" PRIMARY KEY ("session_id")
);

-- CreateTable
CREATE TABLE "flavor" (
    "session_id" INTEGER NOT NULL,
    "maltiness" INTEGER NOT NULL,
    "hop_aroma" INTEGER NOT NULL,
    "richness" INTEGER NOT NULL,
    "fruitiness" INTEGER NOT NULL,
    "sweetness" INTEGER NOT NULL,
    "bitterness" INTEGER NOT NULL,

    CONSTRAINT "flavor_pkey" PRIMARY KEY ("session_id")
);

-- CreateTable
CREATE TABLE "appearance" (
    "session_id" INTEGER NOT NULL,
    "beer_head" INTEGER NOT NULL,
    "clarity" INTEGER NOT NULL,

    CONSTRAINT "appearance_pkey" PRIMARY KEY ("session_id")
);

-- CreateTable
CREATE TABLE "overall" (
    "session_id" INTEGER NOT NULL,
    "overall_tasting" INTEGER NOT NULL,

    CONSTRAINT "overall_pkey" PRIMARY KEY ("session_id")
);

-- CreateTable
CREATE TABLE "detailed_des" (
    "session_id" INTEGER NOT NULL,
    "alcoholic_fusel_notes" BOOLEAN,
    "solvent_like" BOOLEAN,
    "floral" BOOLEAN,
    "currant_like" BOOLEAN,
    "caramelly" BOOLEAN,
    "grassy" BOOLEAN,
    "tallow_fatty_acid" BOOLEAN,
    "diacetyl" BOOLEAN,
    "tart_butyric_acid" BOOLEAN,
    "medicinal_phenolic" BOOLEAN,
    "sewage_like" BOOLEAN,
    "hydrogen_sulfide" BOOLEAN,
    "sulfurous" BOOLEAN,
    "cooked_vegetables" BOOLEAN,
    "oniony" BOOLEAN,
    "grainy_notes" BOOLEAN,
    "wort" BOOLEAN,
    "burnt_toasted" BOOLEAN,
    "oxidized" BOOLEAN,
    "citrus" BOOLEAN,
    "acetaldehyde" BOOLEAN,
    "vanilla" BOOLEAN,
    "rough_raw_bitter" BOOLEAN,
    "musty" BOOLEAN,
    "astringency" BOOLEAN,
    "metallic" BOOLEAN,
    "light_struck" BOOLEAN,
    "sour" BOOLEAN,
    "vinegary" BOOLEAN,
    "cheesy_isovaleric_acid" BOOLEAN,

    CONSTRAINT "detailed_des_pkey" PRIMARY KEY ("session_id")
);

-- CreateIndex
CREATE INDEX "tasting_session_taster_id_idx" ON "tasting_session"("taster_id");

-- CreateIndex
CREATE INDEX "tasting_session_batch_id_idx" ON "tasting_session"("batch_id");

-- CreateIndex
CREATE INDEX "tasting_session_beer_id_idx" ON "tasting_session"("beer_id");

-- AddForeignKey
ALTER TABLE "tasting_session" ADD CONSTRAINT "tasting_session_taster_id_fkey" FOREIGN KEY ("taster_id") REFERENCES "taster"("taster_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tasting_session" ADD CONSTRAINT "tasting_session_batch_id_fkey" FOREIGN KEY ("batch_id") REFERENCES "batch"("batch_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tasting_session" ADD CONSTRAINT "tasting_session_beer_id_fkey" FOREIGN KEY ("beer_id") REFERENCES "beer"("beer_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "flavor" ADD CONSTRAINT "flavor_session_id_fkey" FOREIGN KEY ("session_id") REFERENCES "tasting_session"("session_id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "appearance" ADD CONSTRAINT "appearance_session_id_fkey" FOREIGN KEY ("session_id") REFERENCES "tasting_session"("session_id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "overall" ADD CONSTRAINT "overall_session_id_fkey" FOREIGN KEY ("session_id") REFERENCES "tasting_session"("session_id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "detailed_des" ADD CONSTRAINT "detailed_des_session_id_fkey" FOREIGN KEY ("session_id") REFERENCES "tasting_session"("session_id") ON DELETE CASCADE ON UPDATE CASCADE;
