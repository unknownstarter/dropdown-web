import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import type { NextConfig } from "next";
import type { GameFile } from "./lib/game";

// Games live at /game/<name>. Each game keeps its own site and repository; this only maps the address.
// Every .ts file in games/ is a game, and its file name is <name>. Nothing here changes when a game is added.
// (The app reads the same folder through lib/games.ts; this file runs outside the bundler, so it reads the folder itself.)
const GAMES_DIR = path.join(process.cwd(), "games");

const origins = readdirSync(GAMES_DIR)
    .filter((file) => file.endsWith(".ts"))
    .sort()
    .map((file): [string, string] => {
        // eslint-disable-next-line @typescript-eslint/no-require-imports
        const game: GameFile = require(path.join(GAMES_DIR, file)).default;
        return [file.slice(0, -3), game.origin];
    });

// Wikis live at /<wiki>/docs, one folder in wiki/ each (see lib/wiki.ts). Until a wiki's game has a page of its own
// at /<wiki>, that address leads to the wiki. The move is temporary so it can be taken back.
const WIKI_DIR = path.join(process.cwd(), "wiki");

const wikis = existsSync(WIKI_DIR)
    ? readdirSync(WIKI_DIR, { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => entry.name).sort()
    : [];

const nextConfig: NextConfig = {
    // The html tag says English on every page, so the Korean sections name their language in a header, which Bing reads.
    async headers() {
        const korean = [{ key: "Content-Language", value: "ko" }];
        return [...wikis.map((wiki) => `/${wiki}/docs/:path*`), "/ko/:path*"].map((source) => ({ source, headers: korean }));
    },
    async redirects() {
        return wikis.map((wiki) => ({ source: `/${wiki}`, destination: `/${wiki}/docs`, permanent: false }));
    },
    async rewrites() {
        return origins.flatMap(([name, origin]) => [
            { source: `/game/${name}`, destination: `${origin}/` },
            { source: `/game/${name}/:path*`, destination: `${origin}/:path*` },
        ]);
    },
};

export default nextConfig;
