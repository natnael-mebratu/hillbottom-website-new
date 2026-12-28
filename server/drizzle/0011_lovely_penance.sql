ALTER TABLE "site_media" ADD COLUMN "promo_bar_active" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "site_media" ADD COLUMN "promo_bar_end_at" timestamp;--> statement-breakpoint
ALTER TABLE "site_media" ADD COLUMN "promo_bar_text" varchar(255) DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE "site_media" ADD COLUMN "promo_bar_link_label" varchar(100) DEFAULT 'Check Them Out' NOT NULL;--> statement-breakpoint
ALTER TABLE "site_media" ADD COLUMN "promo_bar_link_url" text DEFAULT '' NOT NULL;