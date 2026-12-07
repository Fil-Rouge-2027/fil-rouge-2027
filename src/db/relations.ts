import { defineRelations } from "drizzle-orm";
import * as schema from "./schema.js";

export const relations = defineRelations(schema, (r) => ({
	users: {
		favoriteHikes: r.many.favoriteHikes(),
		completedHikes: r.many.completedHikes(),
		searchHistory: r.many.searches({
			from: r.users.userId,
			to: r.searches.userId,
		}),
	},
	hikes: {
		favorites: r.many.favoriteHikes(),
		completions: r.many.completedHikes(),
		mediaItems: r.many.hikeMedia({
			from: r.hikes.id,
			to: r.hikeMedia.hikeId,
		}),
		sourceDataset: r.one.sourceDatasets({
			from: r.hikes.sourceDatasetKey,
			to: r.sourceDatasets.datasetKey,
		}),
	},
	favoriteHikes: {
		user: r.one.users({
			from: r.favoriteHikes.userId,
			to: r.users.userId,
			optional: false,
		}),
		hike: r.one.hikes({
			from: r.favoriteHikes.hikeId,
			to: r.hikes.id,
			optional: false,
		}),
	},
	completedHikes: {
		user: r.one.users({
			from: r.completedHikes.userId,
			to: r.users.userId,
			optional: false,
		}),
		hike: r.one.hikes({
			from: r.completedHikes.hikeId,
			to: r.hikes.id,
			optional: false,
		}),
	},
	sourceDatasets: {
		hikes: r.many.hikes({
			from: r.sourceDatasets.datasetKey,
			to: r.hikes.sourceDatasetKey,
		}),
	},
}));
