CREATE TYPE "hike_activity" AS ENUM('hiking', 'trail_running', 'mountain_biking', 'road_cycling', 'gravel_cycling', 'horseback_riding', 'cross_country_skiing', 'ski_touring', 'snowshoeing', 'other');--> statement-breakpoint
CREATE TYPE "hike_difficulty" AS ENUM('very_easy', 'easy', 'moderate', 'hard', 'very_hard');--> statement-breakpoint
CREATE TYPE "hike_route_type" AS ENUM('loop', 'out_and_back', 'point_to_point', 'multi_stage', 'stage');--> statement-breakpoint
CREATE TABLE "completed_hikes" (
	"user_id" uuid,
	"hike_id" uuid,
	"completed_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "completed_hikes_pkey" PRIMARY KEY("user_id","hike_id")
);
--> statement-breakpoint
CREATE TABLE "favorite_hikes" (
	"user_id" uuid,
	"hike_id" uuid,
	"saved_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "favorite_hikes_pkey" PRIMARY KEY("user_id","hike_id")
);
--> statement-breakpoint
CREATE TABLE "hike_media" (
	"id" uuid PRIMARY KEY DEFAULT uuidv7(),
	"hike_id" uuid NOT NULL,
	"url" text NOT NULL,
	"thumbnail_url" text,
	"caption" text,
	"author" text,
	"license" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "hikes" (
	"id" uuid PRIMARY KEY DEFAULT uuidv7(),
	"name" text NOT NULL,
	"description" text,
	"detailed_description" text,
	"directions" text NOT NULL,
	"activity" "hike_activity" NOT NULL,
	"route_type" "hike_route_type",
	"departure_name" text NOT NULL,
	"arrival_name" text NOT NULL,
	"municipality_names" text,
	"municipality_insee_codes" text,
	"distance_m" integer NOT NULL,
	"duration_minutes" integer,
	"waymarking" text,
	"difficulty" "hike_difficulty",
	"source_difficulty" text,
	"max_elevation_m" integer,
	"min_elevation_m" integer,
	"elevation_gain_m" integer,
	"elevation_loss_m" integer,
	"themes" text,
	"recommendations" text,
	"accessibility_notes" text,
	"road_access" text,
	"public_transport" text,
	"parking_info" text,
	"parking_location" geometry(point,4326),
	"surface_types" text,
	"route" geometry(MultiLineString,4326) NOT NULL,
	"pdipr_registered" boolean,
	"pdipr_registration_date" date,
	"source_dataset" text NOT NULL,
	"source_id" text NOT NULL,
	"source_uuid" uuid,
	"producer" text NOT NULL,
	"source_url" text,
	"osm_relation_id" bigint,
	"parent_source_id" text,
	"source_created_date" date,
	"source_updated_date" date
);
--> statement-breakpoint
CREATE TABLE "searches" (
	"id" uuid PRIMARY KEY DEFAULT uuidv7(),
	"user_id" uuid NOT NULL,
	"query" text,
	"filters" jsonb,
	"searched_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "source_datasets" (
	"dataset_key" text PRIMARY KEY,
	"name" text NOT NULL,
	"publisher" text NOT NULL,
	"publisher_contact_email" text NOT NULL,
	"license" text NOT NULL,
	"url" text NOT NULL
);
--> statement-breakpoint
ALTER TABLE "users" DROP COLUMN "user_created_at";--> statement-breakpoint
CREATE INDEX "completed_hikes_hike_id_idx" ON "completed_hikes" ("hike_id");--> statement-breakpoint
CREATE INDEX "favorite_hikes_hike_id_idx" ON "favorite_hikes" ("hike_id");--> statement-breakpoint
CREATE UNIQUE INDEX "hike_media_hike_id_url_idx" ON "hike_media" ("hike_id","url");--> statement-breakpoint
CREATE UNIQUE INDEX "hike_source_dataset_source_id_idx" ON "hikes" ("source_dataset","source_id");--> statement-breakpoint
CREATE INDEX "searches_user_id_searched_at" ON "searches" ("user_id","searched_at");--> statement-breakpoint
ALTER TABLE "completed_hikes" ADD CONSTRAINT "completed_hikes_user_id_users_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("user_id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "completed_hikes" ADD CONSTRAINT "completed_hikes_hike_id_hikes_id_fkey" FOREIGN KEY ("hike_id") REFERENCES "hikes"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "favorite_hikes" ADD CONSTRAINT "favorite_hikes_user_id_users_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("user_id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "favorite_hikes" ADD CONSTRAINT "favorite_hikes_hike_id_hikes_id_fkey" FOREIGN KEY ("hike_id") REFERENCES "hikes"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "hike_media" ADD CONSTRAINT "hike_media_hike_id_hikes_id_fkey" FOREIGN KEY ("hike_id") REFERENCES "hikes"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "hikes" ADD CONSTRAINT "hikes_source_dataset_source_datasets_dataset_key_fkey" FOREIGN KEY ("source_dataset") REFERENCES "source_datasets"("dataset_key");--> statement-breakpoint
ALTER TABLE "searches" ADD CONSTRAINT "searches_user_id_users_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("user_id") ON DELETE CASCADE;