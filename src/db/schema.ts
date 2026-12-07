import { sql } from "drizzle-orm";
import {
	bigint,
	boolean,
	customType,
	date,
	geometry,
	index,
	integer,
	jsonb,
	pgEnum,
	primaryKey,
	snakeCase,
	text,
	timestamp,
	uniqueIndex,
	uuid,
	varchar,
} from "drizzle-orm/pg-core";

const { table: pgTable } = snakeCase;

const multiLineString = customType<{ data: string }>({
	dataType: () => "geometry(MultiLineString, 4326)",
});

// Reusable helper to add timestamps
const timestamps = () => ({
	createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
	updatedAt: timestamp({ withTimezone: true })
		.notNull()
		.defaultNow()
		.$onUpdate(() => new Date()),
});

export const hikeActivity = pgEnum("hike_activity", [
	"hiking",
	"trail_running",
	"mountain_biking",
	"road_cycling",
	"gravel_cycling",
	"horseback_riding",
	"cross_country_skiing",
	"ski_touring",
	"snowshoeing",
	"other",
]);

export const hikeRouteType = pgEnum("hike_route_type", [
	"loop",
	"out_and_back",
	"point_to_point",
	"multi_stage",
	"stage",
]);

export const hikeDifficulty = pgEnum("hike_difficulty", [
	"very_easy",
	"easy",
	"moderate",
	"hard",
	"very_hard",
]);

export const users = pgTable("users", {
	userId: uuid().primaryKey().default(sql`uuidv7()`),
	userName: varchar({ length: 100 }).notNull(),
	userEmail: varchar({ length: 255 }).notNull().unique(),
	userPasswordHash: text().notNull(),
	userAvatarUrl: text(),
	...timestamps,
});

export const sourceDatasets = pgTable("source_datasets", {
	datasetKey: text().primaryKey().notNull(),
	name: text().notNull(),
	publisher: text().notNull(),
	publisher_contact_email: text().notNull(),
	license: text().notNull(),
	url: text().notNull(),
	...timestamps,
});

export const hikes = pgTable(
	"hikes",
	{
		id: uuid().primaryKey().default(sql`uuidv7()`),
		name: text().notNull(),
		description: text(),
		detailedDescription: text(),
		directions: text().notNull(),
		activity: hikeActivity().notNull(),
		routeType: hikeRouteType(),
		departureName: text().notNull(),
		arrivalName: text().notNull(),
		municipalityNames: text(),
		municipalityInseeCodes: text(),
		distanceM: integer().notNull(),
		durationMinutes: integer(),
		waymarking: text(),
		difficulty: hikeDifficulty(),
		sourceDifficulty: text(),
		maxElevationM: integer(),
		minElevationM: integer(),
		elevationGainM: integer(),
		elevationLossM: integer(),
		themes: text(),
		recommendations: text(),
		accessibilityNotes: text(),
		roadAccess: text(),
		publicTransport: text(),
		parkingInfo: text(),
		parkingLocation: geometry({ type: "point", srid: 4326 }),
		surfaceTypes: text(),
		route: multiLineString().notNull(),
		pdiprRegistered: boolean(),
		pdiprRegistrationDate: date(),
		sourceDatasetKey: text()
			.notNull()
			.references(() => sourceDatasets.datasetKey),
		sourceId: text().notNull(),
		sourceUuid: uuid(),
		producer: text().notNull(),
		sourceUrl: text(),
		osmRelationId: bigint({ mode: "bigint" }),
		parentSourceId: text(),
		sourceCreatedDate: date(),
		sourceUpdatedDate: date(),
		...timestamps,
	},
	(table) => [
		// Prevents hikes from duplicating on re-imports
		uniqueIndex("hike_source_dataset_source_id_idx").on(
			table.sourceDatasetKey,
			table.sourceId,
		),
	],
);

export const favoriteHikes = pgTable(
	"favorite_hikes",
	{
		userId: uuid()
			.notNull()
			.references(() => users.userId, { onDelete: "cascade" }),
		hikeId: uuid()
			.notNull()
			.references(() => hikes.id, { onDelete: "cascade" }),
		savedAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
	},
	(table) => [
		primaryKey({ columns: [table.userId, table.hikeId] }),
		index("favorite_hikes_hike_id_idx").on(table.hikeId),
	],
);

export const completedHikes = pgTable(
	"completed_hikes",
	{
		userId: uuid()
			.notNull()
			.references(() => users.userId, { onDelete: "cascade" }),
		hikeId: uuid()
			.notNull()
			.references(() => hikes.id, { onDelete: "cascade" }),
		completedAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
	},
	(table) => [
		primaryKey({ columns: [table.userId, table.hikeId] }),
		index("completed_hikes_hike_id_idx").on(table.hikeId),
	],
);

export const searches = pgTable(
	"searches",
	{
		id: uuid().primaryKey().default(sql`uuidv7()`),
		userId: uuid()
			.notNull()
			.references(() => users.userId, { onDelete: "cascade" }),
		query: text(),
		// TODO: define the type of the json object
		filters: jsonb(),
		searchedAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
	},
	(table) => [
		index("searches_user_id_searched_at").on(table.userId, table.searchedAt),
	],
);
export const hikeMedia = pgTable(
	"hike_media",
	{
		id: uuid().primaryKey().default(sql`uuidv7()`),
		hikeId: uuid()
			.notNull()
			.references(() => hikes.id, { onDelete: "cascade" }),
		url: text().notNull(),
		thumbnail_url: text(),
		caption: text(),
		author: text(),
		license: text().notNull(),
		...timestamps,
	},
	(table) => [
		uniqueIndex("hike_media_hike_id_url_idx").on(table.hikeId, table.url),
	],
);
