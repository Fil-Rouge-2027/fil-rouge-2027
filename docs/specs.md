# Specifications

## Overview

Web application for users to find hikes in France, explore them on an interactive map, compare routes, and save them to favorites.
It brings together open hiking data from all across France.

## Functional scope

This section defines what's to be shipped in the MVP and what is deferred, based on the
[client specifications](./references/client-specifications.md).

### MVP

**Discover and compare hikes**

- Search for hikes by city, mountain range, or region.
- Filter results by difficulty, distance, duration, elevation gain, or theme.
- Explore results on an interactive map, preview hikes, and open their details.
- Compare hikes side by side.

**Save and organize hikes**

- Add hikes to Favorites or to a To do list.
- View both lists and remove hikes from them.

**Manage an account**

- Sign up, log in, and view your profile.
- View your search history.

### Optional

- Search for hikes by point of interest and display points of interest on the map.
- View recently viewed hikes and saved selection history.
- Get personalized hike suggestions.

## User flow

<picture>
  <source media="(prefers-color-scheme: light)" srcset="./assets/user-flow.png">
  <img src="./assets/user-flow-dark.png">
</picture>

## Data model

The proposed model uses [PostgreSQL](https://www.postgresql.org/docs/) with [PostGIS](https://postgis.net/documentation/) to store hike routes and parking locations.

- **Hikes:** Each hike stores its route geometry and it's attributes, such as distance, duration, difficulty, and elevation gain.
- **User activity:** Favorites, completed hikes, and search history are stored per account.
- **Data sources:** Each hike links to its original dataset. The dataset key and source ID together prevent duplicate imports of the same source record.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="./assets/database-schema.png">
  <img src="./assets/database-schema-dark.png">
</picture>

See the [DBML diagram](https://dbdocs.io/embed/7f1006c844da68865946184cfa5b990d/9d025f368af04cdc9691f6b96e4535e1) for the fields, types, constraints and indexes.
