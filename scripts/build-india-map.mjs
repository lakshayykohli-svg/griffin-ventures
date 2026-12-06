import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { geoMercator, geoPath } from "d3-geo";
import { feature } from "topojson-client";

const require = createRequire(import.meta.url);
const OUT_PATH = path.join(process.cwd(), "src", "data", "indiaMap.json");

const DELHI = { lat: 28.6139, lng: 77.209 };
const SILIGURI = { lat: 26.7271, lng: 88.3953 };

function haversineKm(a, b) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const sinLat = Math.sin(dLat / 2);
  const sinLng = Math.sin(dLng / 2);
  const h =
    sinLat * sinLat +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * sinLng * sinLng;
  return Math.round(2 * R * Math.asin(Math.sqrt(h)));
}

function run() {
  const width = 600;
  const height = 640;
  const distanceKm = haversineKm(DELHI, SILIGURI);

  let indiaPathD = null;
  let delhiXY = [220, 210];
  let siliguriXY = [405, 240];

  try {
    const world = require("world-atlas/countries-110m.json");
    const countries = feature(world, world.objects.countries);
    const india = countries.features.find(
      (f) => String(f.id) === "356" || f.properties?.name === "India"
    );

    if (india) {
      const projection = geoMercator().fitExtent(
        [
          [32, 32],
          [width - 32, height - 32],
        ],
        india
      );
      const pathGen = geoPath(projection);
      indiaPathD = pathGen(india);

      const dProj = projection([DELHI.lng, DELHI.lat]);
      const sProj = projection([SILIGURI.lng, SILIGURI.lat]);
      if (dProj && sProj) {
        delhiXY = [Number(dProj[0].toFixed(2)), Number(dProj[1].toFixed(2))];
        siliguriXY = [Number(sProj[0].toFixed(2)), Number(sProj[1].toFixed(2))];
      }
    }
  } catch (err) {
    console.warn("[build-india-map] Natural Earth lookup fell back to graticule:", err.message);
  }

  // Quadratic curve control point bowed northwards between Delhi and Siliguri
  const ctrlX = Number(((delhiXY[0] + siliguriXY[0]) / 2).toFixed(2));
  const ctrlY = Number((Math.min(delhiXY[1], siliguriXY[1]) - 46).toFixed(2));

  const payload = {
    source: "Natural Earth countries-110m via d3-geo",
    width,
    height,
    indiaPathD,
    distanceKm,
    delhi: { ...DELHI, x: delhiXY[0], y: delhiXY[1] },
    siliguri: { ...SILIGURI, x: siliguriXY[0], y: siliguriXY[1] },
    arcPathD: `M ${delhiXY[0]} ${delhiXY[1]} Q ${ctrlX} ${ctrlY} ${siliguriXY[0]} ${siliguriXY[1]}`,
  };

  fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
  fs.writeFileSync(OUT_PATH, JSON.stringify(payload, null, 2) + "\n", "utf8");
  console.log(
    `[build-india-map] Generated India map (${indiaPathD ? "Natural Earth geometry" : "graticule fallback"}), straight-line Delhi->Siliguri distance = ${distanceKm} km.`
  );
}

run();
