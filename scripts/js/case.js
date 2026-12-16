#!/usr/bin/env node
"use strict";

const { execSync, spawnSync } = require("child_process");
const fs = require("fs");
const path = require("path");
const YAML = require("yaml");

const ROOT = path.resolve(__dirname, "../..");
// Ergogen comes from `npm install`, so it doesn't have to be on your PATH.
process.env.PATH = path.join(ROOT, "node_modules", ".bin") + path.delimiter + process.env.PATH;
const CONFIG = path.join(ROOT, "config.yaml");
const GENERATED = path.join(ROOT, "config.generated.yaml");
const CASES_DIR = path.join(ROOT, "models", "cases");
const WATCH_DIR = path.join(ROOT, "watch");
const SCAD = "flatpak run --env=QT_QPA_PLATFORM=xcb org.openscad.OpenSCAD//beta";
const REQUIRED = [
  "battery_section",
  "power_switch",
  "trrs_diameter",
  "fiveway",
  "utility_buttons",
  "mcu_height",
  "usb_cutout_height",
  "mcu_cut",
  "battery_section_height",
  "magnetic_case",
  "tilt_degrees",
  "wrist_rest",
  "sides",
  "test",
];

// The 5-way switch can be on one half only, so top.scad and bottom.scad cut
// these per side instead.
const FIVEWAY = new Set([
  "fiveway_pocket",
  "fiveway_hole",
  "fiveway_pad_rebates",
  "diode_pockets_fiveway",
]);
const UTILITY = new Set([
  "utility_pin_pocket_ne",
  "utility_pin_pocket_se",
  "utility_pin_pocket_nw",
  "utility_pin_pocket_sw",
  "utility_button_hole",
  "utility_pin_rebates",
  "diode_pockets_utility",
]);
const BATTERY_SECTION = new Set([
  "battery_block",
  "battery_walls",
  "m2_battery_pillar_outer",
  "m2_battery_pillar_insert",
  "jst_cover_walls",
  "jst_cover_lid",
  "battery_jst_cut",
  "battery_shape",
  "jst_plate_opening",
  "m2_plate_jst_hole",
]);
const FEET = new Set(["feet"]);
const TRRS = new Set(["trrs_port_cut"]);
const MAGNETIC = new Set(["magnet_boss", "magnet_hole"]);
// Left out of the switch test top, along with the plate under the cover
// (top.scad).
const MCU_COVER = new Set([
  "mcu_cover_solid",
  "mcu_cover_cavity",
  "mcu_port_bridge",
  "m2_cover_mcu_pillar_insert",
]);
const WRIST = new Set([
  "wrist_boss_w0",
  "wrist_boss_w1",
  "wrist_boss_w2",
  "wrist_boss_e0",
  "wrist_boss_e1",
  "wrist_boss_e2",
  "wrist_hole_w0",
  "wrist_hole_w1",
  "wrist_hole_w2",
  "wrist_hole_e0",
  "wrist_hole_e1",
  "wrist_hole_e2",
]);
const WIRED_NAMES = {
  m2_plate_inserts: "m2_plate_inserts_wired",
  m2_cover_hole_clear: "m2_cover_mcu_hole_clear",
  m2_plate_holes: "m2_plate_holes_wired",
};

// Port openings. Each is centred on its part, measured from the top of the
// PCB, with the same room above and below. cut_h is the full opening height.
// The TRRS opening is sized by TRRS_OPENING instead.
const PORT_R = 2;
const PORTS = {
  // Its centre comes from usb_cutout_height in the case config.
  usb: { cut_h: 8 },
  // Bottom edge 2.5 mm below the PCB top on the outside. The taper lifts it
  // clear of the floor inside.
  reset: { above_pcb: 2.5, cut_h: 10 },
};

// The reset opening narrows toward the button so a finger can reach through
// the 3.6 mm wall. The outside keeps the full opening. At the inside face each
// edge has moved in by these amounts, reached RESET_CONE_STOP before the
// inside face so the last bit of wall is a straight hole, not a sharp edge.
// Sides are as seen from outside the left half: right is north, where the
// finger has room; left is near the wall.
const RESET_TAPER = { right: 4, top: 4.5, left: 2, bottom: 1.5 };
// Inner and outer wall faces, measured out from the reset_switch point along
// its axis (case_inner and case_outer outlines).
const RESET_WALL = { inside: 2.82, outside: 6.42 };
const RESET_CONE_STOP = 0.5;

// The power switch opening goes straight through the wall, all in the bottom
// case. Only the lever of the Alps SSSS811101 reaches into the wall: 1.3 mm
// wide, sliding 1.5 mm, so it sweeps 2.8 mm. It is 1.1 mm thick, from 0.1 to
// 1.2 mm above the PCB. At the inside face the opening clears that by `side`
// on each side and `vertical` above and below, 10.8 by 7.1 mm. Toward the
// outside both sides move out by the side taper and the bottom by the bottom
// taper, so a finger reaches the lever through the 3.6 mm wall. The top goes
// as high as the battery section allows (powerHeights). Like the reset
// opening, the last RESET_CONE_STOP before the inside face is straight. With
// a low battery section the inside's top comes down too, to `min_top` over
// the lever at the least.
//
// With a battery section, the JST hood's north-east corner is 9.5 mm east of
// the switch (jst_cover_shape in config.yaml), and the outside of the opening
// clips just the tip of its rounded corner, so it stays in the battery
// section's wall.
const POWER_LEVER = { sweep: 2.8, bottom: 0.1, top: 1.2 };
const POWER_CLEAR = { side: 4, vertical: 3, min_top: 1 };
const POWER_TAPER = { side: 4.5, bottom: 1.1 };
// Without a battery section, the opening is as tall as with a battery section
// this high, the wireless cases'.
const POWER_PLAIN_SECTION_H = 6;
// The housing over the switch on the plate, when there is no battery section.
// From the footprint: the tab pads reach 4.15 mm each side of the switch
// point, the terminal pads 2.485 mm behind it, and the body is 1.4 mm tall.
// The cavity clears those by `clear`, and its back wall is `wall` thick.
// Seen along the lever, the housing and the wall beside it in the bottom have
// one shape: the outside of the opening grown by `around_port`, over its top
// and rounded corners, with the sides straight down (power_hood_profile in
// ports.scad). From the switch's middle to its back, both of the housing's
// sides come in by `slant`, so the south end reaches at most `left_max` east
// of the switch, 1.1 mm short of the middle column's top key.
const POWER_HOUSING = {
  half_len: 4.15,
  back: 2.485,
  body_h: 1.4,
  clear: 0.5,
  wall: 1.5,
  around_port: 1,
  slant: 2,
  left_max: 9.15,
};

// Heights of the power switch opening above the underside of the bottom case,
// on the inside face and the outside. The outside reaches up to as far under
// the top of the bottom case's wall around the battery section, where the
// battery cover sits, as the bottom of the outside is over the underside;
// without a battery section, as with POWER_PLAIN_SECTION_H. Is that lower than
// the inside's top, the inside's top comes down with it.
function powerHeights(feat) {
  const z0 = pcbTopZ() + POWER_LEVER.bottom - POWER_CLEAR.vertical;
  const outZ0 = z0 - POWER_TAPER.bottom;
  const sectionH = feat.battery_section ? feat.battery_section_h : POWER_PLAIN_SECTION_H;
  const outZ1 = batteryWallTop(sectionH) - outZ0;
  const z1 = Math.min(pcbTopZ() + POWER_LEVER.top + POWER_CLEAR.vertical, outZ1);
  return {
    power_z0: mm(z0),
    power_z1: mm(z1),
    power_out_z0: mm(outZ0),
    power_out_z1: mm(outZ1),
  };
}

// Half the width of the power switch opening on the inside face.
function powerInnerHalfW() {
  return POWER_LEVER.sweep / 2 + POWER_CLEAR.side;
}

// How far each side of the switch the housing on the plate and the wall
// beside it in the bottom reach, without a battery section: the outside of
// the opening plus POWER_HOUSING.around_port.
function powerHoodSide() {
  const h = POWER_HOUSING;
  const side = mm(powerInnerHalfW() + POWER_TAPER.side + h.around_port);
  if (side - h.slant > h.left_max) {
    die("The south end of the power switch's housing reaches past POWER_HOUSING.left_max, into the middle column's top key");
  }
  if (side - h.slant < h.half_len + h.clear + h.wall) {
    die("The power switch's housing is narrower than its cavity and walls");
  }
  return side;
}

function powerHousingDefines() {
  const h = POWER_HOUSING;
  const pcbTop = pcbTopZ();
  const portTop = powerHeights({ battery_section: false }).power_out_z1;
  return {
    power_cavity_half_w: mm(h.half_len + h.clear),
    power_cavity_back: mm(h.back + h.clear),
    power_cavity_top: mm(pcbTop + h.body_h + h.clear),
    power_housing_back: mm(h.back + h.clear + h.wall),
    power_housing_slant: h.slant,
    power_wall_h: mm(portTop + h.around_port),
  };
}

// Inner and outer wall faces, out from the power_switch point along the lever.
const POWER_WALL = { inside: 2.55, outside: 6.15 };

// The PJ-320A's round nose reaches 2 mm past the trrs point, 1.1 mm into the
// wall. The inner `hug` of the wall gets a round hole around it instead of
// the full opening. Nose is 5 mm across, centred 2.5 mm above the PCB; the
// hole adds `clearance` all round. The outer opening is centred on it.
const TRRS_SHAPE = {
  hug: 1,
  nose_d: 5,
  nose_above_pcb: 2.5,
  clearance: 0.3,
};
// Inner and outer wall faces, out from the trrs point along its axis.
const TRRS_WALL = { inside: 0.9, outside: 4.5 };

// The TRRS opening on the outside of the wall, where the plug goes in. Its
// width is trrs_diameter from the case config, and it is `shorter` less tall.
// Its centre stays `above_pcb` over the PCB top, so a larger diameter grows it
// by the same amount on every side, for plugs with a thicker body. At 8 mm it
// clears the PJ-320A body (6 mm wide, 5 mm tall on the PCB) by 1 mm all
// round, with the top edge 0.5 mm higher still. The round hole around the
// jack's nose (TRRS_SHAPE) keeps its size, and the opening has to be at least
// `min_over_hole` wider than it.
const TRRS_OPENING = { above_pcb: 2.75, shorter: 0.5, min_over_hole: 1 };

// Diameter of the round hole around the jack's nose.
function trrsHoleD() {
  return mm(TRRS_SHAPE.nose_d + 2 * TRRS_SHAPE.clearance);
}

function trrsMinDiameter() {
  return mm(trrsHoleD() + TRRS_OPENING.min_over_hole);
}

// The battery's JST socket sits under the hood of the battery cover. JST PH
// datasheet, side entry: 4.8 mm above the PCB with the plug in. The hood's
// ceiling stays `clearance` above that.
const JST_PLUG = { part: "S2B-PH-K-S", mated_h: 4.8, clearance: 1 };

// Height of the PCB top above the underside of the bottom case.
function pcbTopZ() {
  const units = loadErgogen().units;
  return units.bottom_floor + units.pcb_h;
}

// Height of the top's MCU walls below the plate. Its cylinders are as long, so
// with them on the PCB, the split sits this far above the PCB top.
const MCU_PORT_STUB_H = 3;

let resetCache = null;

// Where the reset opening sits and how wide it is, from the ergogen points
// and the reset_cut_w / reset_cut_shift units.
function resetDefines() {
  if (!resetCache) {
    const { units, points } = ergogenModel(loadErgogen());
    const p = points.reset_switch;
    if (!p) die("reset_switch point is missing");
    resetCache = {
      reset_x: mm(p.x),
      reset_y: mm(p.y),
      reset_rot: mm(p.r),
      // Point's local +x is the left edge (seen from outside), -x the right.
      reset_left: mm(units.reset_cut_w / 2 + units.reset_cut_shift),
      reset_right: mm(units.reset_cut_w / 2 - units.reset_cut_shift),
      reset_face_in: RESET_WALL.inside,
      reset_face_out: RESET_WALL.outside,
      reset_cone_stop: RESET_CONE_STOP,
      reset_taper_right: RESET_TAPER.right,
      reset_taper_top: RESET_TAPER.top,
      reset_taper_left: RESET_TAPER.left,
      reset_taper_bottom: RESET_TAPER.bottom,
    };
    const s = points.power_switch;
    if (!s) die("power_switch point is missing");
    Object.assign(resetCache, {
      // The lever is the point's +x (north on both halves). The opening's
      // local +y points out through the wall.
      power_x: mm(s.x),
      power_y: mm(s.y),
      power_rot: mm(s.r - 90),
      power_half_w: mm(powerInnerHalfW()),
      power_taper_side: POWER_TAPER.side,
      power_face_in: POWER_WALL.inside,
      power_face_out: POWER_WALL.outside,
      ...powerHousingDefines(),
      power_hood_wall: POWER_HOUSING.around_port,
    });
    const t = points.trrs;
    if (!t) die("trrs point is missing");
    Object.assign(resetCache, {
      trrs_x: mm(t.x),
      trrs_y: mm(t.y),
      trrs_rot: mm(t.r),
      trrs_face_in: TRRS_WALL.inside,
      trrs_face_out: TRRS_WALL.outside,
      trrs_hug: TRRS_SHAPE.hug,
      trrs_hole_r: mm(trrsHoleD() / 2),
      trrs_hole_z: mm(pcbTopZ() + TRRS_SHAPE.nose_above_pcb),
    });
  }
  return resetCache;
}

function portDefines(feat) {
  const out = { port_r: PORT_R };
  const pcbTop = pcbTopZ();
  for (const [name, p] of Object.entries(PORTS)) {
    const port = name === "usb" ? usbCut(feat) : { above: p.above_pcb, cut_h: p.cut_h };
    out[`${name}_center_z`] = mm(pcbTop + port.above);
    out[`${name}_cut_h`] = mm(port.cut_h);
  }
  return {
    ...out,
    ...resetDefines(),
    ...powerHeights(feat),
    ...trrsDefines(feat),
  };
}

// Height and width of the TRRS opening (TRRS_OPENING). Without a jack,
// ports.scad keeps its defaults and cuts nothing.
function trrsDefines(feat) {
  const d = feat.trrs_diameter;
  if (d === null) return {};
  return {
    trrs_center_z: mm(pcbTopZ() + TRRS_OPENING.above_pcb),
    trrs_cut_h: mm(d - TRRS_OPENING.shorter),
    trrs_left: mm(d / 2),
    trrs_right: mm(d / 2),
  };
}

const MCU_CUT_KEYS = ["dimensions", "offset", "depth", "pocket"];
const POCKET_SIDES = ["north", "east", "south", "west"];
// Roof left above the MCU cavity. Depth is measured down from that top face.
const MCU_CEILING_H = 2.5;

const DEFAULTS = {
  battery_section: true,
  power_switch: true,
  trrs_diameter: 8,
  fiveway: ["left", "right"],
  utility_buttons: true,
  mcu_height: 7.2,
  usb_cutout_height: 3,
  mcu_cut: {
    dimensions: [26.5, 12],
    offset: [0, 0],
    depth: MCU_CEILING_H,
    pocket: null,
  },
  battery_section_height: null,
  magnetic_case: true,
  tilt_degrees: 0,
  wrist_rest: null,
  sides: ["left", "right"],
  test: { crop: null, switch_testing_top_plate: false },
};

const CROP_KEYS = ["xmin", "xmax", "ymin", "ymax", "zmin", "zmax"];
const DEFAULT_CROP = {
  xmin: -34,
  xmax: 42,
  ymin: 58,
  ymax: 110,
  zmin: -8,
  zmax: 16,
};

function die(msg) {
  console.error(msg);
  process.exit(1);
}

function usage() {
  console.log(`Usage: ./models/build.sh [name]
  (no name)   all folders in models/cases/
  <name>      only models/cases/<name>/
./models/cases/<name>/build.sh
  that folder only

./watch/watch.sh
  (no args)   PCB only
./watch/watch.sh <folder> [top|bottom]
  folder      PCB + both cases
./watch/<folder>/watch.sh [top|bottom]
  that folder
`);
}

function listCases() {
  if (!fs.existsSync(CASES_DIR)) return [];
  return fs
    .readdirSync(CASES_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();
}

function defaultConfigText() {
  return JSON.stringify(DEFAULTS, null, 2) + "\n";
}

function ensureConfigFile(dir) {
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, "config.json");
  if (!fs.existsSync(file)) {
    fs.writeFileSync(file, defaultConfigText());
    console.log(`wrote ${path.relative(ROOT, file)} (default)`);
  }
  return file;
}

function missingKeys(raw) {
  return REQUIRED.filter((key) => !Object.prototype.hasOwnProperty.call(raw, key));
}

function formatMissing(file, keys) {
  const lines = keys.map((key) => {
    const value = JSON.stringify(DEFAULTS[key]);
    return `  ${key} needs to be there (default: ${value})`;
  });
  return `${path.relative(ROOT, file)} is missing:\n${lines.join("\n")}`;
}

function cropObjectError() {
  die(
    `test.crop object error\n${JSON.stringify({ crop: DEFAULT_CROP }, null, 2)}`
  );
}

function testObjectError() {
  die(`test object error\n${JSON.stringify(DEFAULTS.test, null, 2)}`);
}

// Depth of every magnet hole of the magnetic case: 4 mm magnets plus 0.4 mm
// for glue.
const MAGNET_HOLE_H = 4.4;
// The least the magnetic case closer is thick over the battery section, in
// each half (see parseBatterySectionHeight).
const CLOSER_BATTERY_MIN = 2;

// Bare tubes for this far from the north face, then the honeycomb.
const WRIST_BRACE_GAP = 6;
const WRIST_REST_MIN = 8;
// Distance between hex centers. The opening across the flats is pitch - wall.
const WRIST_BRACE_PITCH = 6.5;
const WRIST_BRACE_WALL = 1.5;

function parseWristRest(raw) {
  if (!Object.prototype.hasOwnProperty.call(raw, "wrist_rest")) return null;
  const wrist = raw.wrist_rest;
  if (wrist === null) return null;
  if (typeof wrist !== "number" || !Number.isFinite(wrist) || wrist < WRIST_REST_MIN) {
    die(
      `wrist_rest must be null or a length in mm of at least ${WRIST_REST_MIN}`
    );
  }
  return wrist;
}

function mcuCutObjectError() {
  die(`mcu_cut object error\n${JSON.stringify(DEFAULTS.mcu_cut, null, 2)}`);
}

function parseMcuOffset(offset) {
  if (!Array.isArray(offset) || offset.length !== 2) mcuCutObjectError();
  const alongLength = offset[0];
  const alongWidth = offset[1];
  if (typeof alongLength !== "number" || !Number.isFinite(alongLength)) {
    mcuCutObjectError();
  }
  if (typeof alongWidth !== "number" || !Number.isFinite(alongWidth)) {
    mcuCutObjectError();
  }
  return [alongLength, alongWidth];
}

// [north, east, south, west]: how far the pocket under the window reaches past
// it on each side of the display module. null leaves only the window.
function parseMcuPocket(pocket) {
  if (pocket === null) return null;
  if (!Array.isArray(pocket) || pocket.length !== POCKET_SIDES.length) {
    mcuCutObjectError();
  }
  for (const value of pocket) {
    if (typeof value !== "number" || !Number.isFinite(value) || value < 0) {
      mcuCutObjectError();
    }
  }
  return Object.fromEntries(POCKET_SIDES.map((side, i) => [side, pocket[i]]));
}

function parseMcuCut(raw) {
  const cut = raw.mcu_cut;
  if (cut === null || cut === false) return null;
  if (typeof cut !== "object" || Array.isArray(cut)) mcuCutObjectError();
  const keys = Object.keys(cut);
  if (keys.length !== MCU_CUT_KEYS.length) mcuCutObjectError();
  for (const key of MCU_CUT_KEYS) {
    if (!Object.prototype.hasOwnProperty.call(cut, key)) mcuCutObjectError();
  }
  const dims = cut.dimensions;
  if (!Array.isArray(dims) || dims.length !== 2) mcuCutObjectError();
  const length = dims[0];
  const width = dims[1];
  if (typeof length !== "number" || !Number.isFinite(length) || length < 0) {
    mcuCutObjectError();
  }
  if (typeof width !== "number" || !Number.isFinite(width) || width < 0) {
    mcuCutObjectError();
  }
  const offset = parseMcuOffset(cut.offset);
  const depth = cut.depth;
  if (typeof depth !== "number" || !Number.isFinite(depth) || depth < 0) {
    mcuCutObjectError();
  }
  const pocket = parseMcuPocket(cut.pocket);
  if (length === 0 || width === 0) return null;
  return {
    pocket,
    l: length,
    w: width,
    offset_l: offset[0],
    offset_w: offset[1],
    depth,
  };
}

// The battery section's height, measured like mcu_height. null, or the same
// value as mcu_height, puts its top level with the MCU cover's. It can't stand
// higher. Every other wall stops at the top of the switch plate.
//
// The battery cover's hood over the JST socket hangs from the cover down to
// the plate, so the battery section has to stand higher than the cover is
// thick to leave room inside the hood. With a power switch, whose opening is
// in the hood's north wall, the opening's top comes down with the battery
// section (powerHeights), until it is only POWER_CLEAR.min_top over the
// switch's lever.
//
// With a magnetic case, the closer runs over the battery section, mcu_height
// minus battery_section_height thick in each half. Less than
// CLOSER_BATTERY_MIN only warns and uses mcu_height, so the closer leaves the
// battery section out.
function parseBatterySectionHeight(raw, coverH) {
  const h = raw.battery_section_height;
  if (h !== null && (typeof h !== "number" || !Number.isFinite(h))) {
    die("battery_section_height must be null or a number of mm, measured like mcu_height");
  }
  if (!raw.battery_section) {
    if (h !== null) console.log("battery_section_height is ignored without a battery section");
    return coverH;
  }
  if (h === null) return coverH;
  if (h > coverH) {
    die(
      `battery_section_height can't be more than mcu_height (${coverH}): the battery section would stand above the MCU cover`
    );
  }
  const roof = loadErgogen().units.battery_roof;
  if (h <= roof) {
    die(
      `battery_section_height must be more than ${roof}, the battery cover's thickness, or its hood over the JST socket has no room inside`
    );
  }
  if (raw.power_switch) {
    const { power_out_z0: outZ0 } = powerHeights({ battery_section: false });
    const top = pcbTopZ() + POWER_LEVER.top + POWER_CLEAR.min_top;
    const lo = mm(top + outZ0 + roof - bottomH(0));
    if (h < lo) {
      die(
        `battery_section_height must be at least ${lo} with a power switch, so its opening still reaches ${POWER_CLEAR.min_top} mm over the switch's lever`
      );
    }
  }
  const step = mm(coverH - h);
  if (raw.magnetic_case && step > 0 && step < CLOSER_BATTERY_MIN) {
    console.warn(
      `Warning: battery_section_height ${h} is less than ${CLOSER_BATTERY_MIN} mm below mcu_height (${coverH}), so the magnetic case closer would be only ${mm(2 * step)} mm thick over the battery section. Using mcu_height instead, so the closer leaves the battery section out.`
    );
    return coverH;
  }
  if (h < batteryJstMin()) {
    console.warn(
      `Warning: battery_section_height ${h} is below ${batteryJstMin()}, so the battery cover's hood no longer clears the ${JST_PLUG.part} with its plug in (${JST_PLUG.mated_h} mm above the PCB) plus ${JST_PLUG.clearance} mm. Only use this with the battery soldered straight to the PCB. The battery's space is ${batteryPocketH(h)} mm tall.`
    );
  }
  return h;
}

// The battery cover's hood clears the JST plug (JST_PLUG) down to this
// battery_section_height. Lower only warns: a battery soldered straight to the
// PCB has no plug.
function batteryJstMin() {
  // The hood's ceiling is the underside of the battery cover.
  const ceiling = pcbTopZ() + JST_PLUG.mated_h + JST_PLUG.clearance;
  return mm(ceiling + loadErgogen().units.battery_roof - bottomH(0));
}

// Top of the bottom case's walls around the battery section, where the
// battery cover sits, above the underside of the bottom case.
function batteryWallTop(sectionH) {
  return mm(bottomH(sectionH) - loadErgogen().units.battery_roof);
}

// Height of the battery's space, from the battery section's floor to the
// underside of its cover.
function batteryPocketH(sectionH) {
  const u = loadErgogen().units;
  return mm(bottomH(sectionH) - u.battery_roof - u.battery_floor);
}

// Centre of the USB cutout, in mm above the PCB top. The MCU-face-down
// receptacle's middle is 3 mm up, which is also the split between the bottom
// and the top at the MCU walls. Raise it when the MCU sits higher. The
// cutout has to cross the split by USB_SPLIT_MIN, so the top's wall doesn't
// end in a thin strip under it (see usbCut), and stay USB_ROOF_MIN under the
// MCU cover's top.
const USB_SPLIT_MIN = 0.5;
const USB_ROOF_MIN = 1;

function parseUsbCutoutHeight(raw, plateH) {
  const c = raw.usb_cutout_height;
  if (typeof c !== "number" || !Number.isFinite(c)) {
    die("usb_cutout_height must be a number of mm above the PCB");
  }
  const half = PORTS.usb.cut_h / 2;
  const lo = mm(MCU_PORT_STUB_H - half + USB_SPLIT_MIN);
  if (c < lo) {
    die(
      `usb_cutout_height must be at least ${lo}. The ${PORTS.usb.cut_h} mm USB cutout has to reach ${USB_SPLIT_MIN} mm over the split between the bottom and the top, ${MCU_PORT_STUB_H} mm above the PCB`
    );
  }
  const hi = mm(plateH + Number(raw.mcu_height) - USB_ROOF_MIN - half);
  if (c > hi) {
    die(
      `usb_cutout_height can be at most ${hi} with mcu_height ${raw.mcu_height}. The ${PORTS.usb.cut_h} mm USB cutout has to stay ${USB_ROOF_MIN} mm under the MCU cover's top`
    );
  }
  return c;
}

// The USB cutout, centre above the PCB top and height: PORTS.usb.cut_h tall
// around usb_cutout_height, but its bottom never sits higher than
// USB_SPLIT_MIN under the split. A higher USB port makes it taller downward.
function usbCut(feat) {
  const half = PORTS.usb.cut_h / 2;
  const top = feat.usb_cutout_height + half;
  const bottom = Math.min(feat.usb_cutout_height - half, MCU_PORT_STUB_H - USB_SPLIT_MIN);
  return { above: (top + bottom) / 2, cut_h: top - bottom };
}

// null leaves out the TRRS jack's opening. Otherwise it is the width of the
// opening in mm (TRRS_OPENING).
function parseTrrsDiameter(raw) {
  const d = raw.trrs_diameter;
  if (d === null) return null;
  const min = trrsMinDiameter();
  if (typeof d !== "number" || !Number.isFinite(d) || d < min) {
    die(
      `trrs_diameter must be null (no TRRS jack) or the width of the TRRS opening in mm, at least ${min}: the ${trrsHoleD()} mm hole around the jack's nose plus ${TRRS_OPENING.min_over_hole} mm`
    );
  }
  return d;
}

function parseTiltDegrees(raw) {
  const tilt = raw.tilt_degrees;
  if (typeof tilt !== "number" || !Number.isFinite(tilt) || tilt < 0) {
    die("tilt_degrees must be a number of degrees");
  }
  return tilt;
}

function parseCropValue(crop) {
  if (crop === null) return null;
  if (typeof crop !== "object" || Array.isArray(crop)) cropObjectError();
  const keys = Object.keys(crop);
  if (keys.length !== CROP_KEYS.length) cropObjectError();
  const out = {};
  for (const key of CROP_KEYS) {
    if (!Object.prototype.hasOwnProperty.call(crop, key)) cropObjectError();
    const value = crop[key];
    if (typeof value !== "number" || !Number.isFinite(value)) cropObjectError();
    out[key] = value;
  }
  return out;
}

function parseTest(raw) {
  const test = raw.test;
  if (test === null || typeof test !== "object" || Array.isArray(test)) {
    testObjectError();
  }
  const keys = Object.keys(test);
  if (
    keys.length !== 2 ||
    !Object.prototype.hasOwnProperty.call(test, "crop") ||
    !Object.prototype.hasOwnProperty.call(test, "switch_testing_top_plate")
  ) {
    testObjectError();
  }
  const flag = test.switch_testing_top_plate;
  if (typeof flag !== "boolean") testObjectError();
  return {
    crop: parseCropValue(test.crop),
    switch_testing_top_plate: flag,
  };
}

function parseFiveway(raw) {
  const sides = raw.fiveway;
  if (!Array.isArray(sides) || !sides.every((s) => s === "left" || s === "right")) {
    die('fiveway must be a list of sides: ["left", "right"], ["left"], ["right"] or []');
  }
  return sides;
}

function parseConfig(raw) {
  const cut = parseMcuCut(raw);
  const test = parseTest(raw);
  const plateH = 1.8;
  const rebateH = 0.6;
  const testRebateH = 6;
  return {
    battery_section: !!raw.battery_section,
    power_switch: !!raw.power_switch,
    trrs_diameter: parseTrrsDiameter(raw),
    fiveway: parseFiveway(raw),
    utility_buttons: !!raw.utility_buttons,
    cover_h: Number(raw.mcu_height),
    usb_cutout_height: parseUsbCutoutHeight(raw, plateH),
    mcu_cut: !!cut,
    mcu_cut_l: cut ? cut.l : 0,
    mcu_cut_w: cut ? cut.w : 0,
    mcu_cut_offset_l: cut ? cut.offset_l : 0,
    mcu_cut_offset_w: cut ? cut.offset_w : 0,
    mcu_cut_depth: cut ? cut.depth : MCU_CEILING_H,
    mcu_pocket: cut ? cut.pocket : null,
    magnetic_case: !!raw.magnetic_case,
    battery_section_h: parseBatterySectionHeight(raw, Number(raw.mcu_height)),
    tilt_degrees: parseTiltDegrees(raw),
    wrist_rest: parseWristRest(raw),
    sides: raw.sides,
    crop: test.crop,
    switch_testing_top_plate: test.switch_testing_top_plate,
    plate_h: test.switch_testing_top_plate
      ? plateH - rebateH + testRebateH
      : plateH,
    switch_rebate_h: test.switch_testing_top_plate ? testRebateH : rebateH,
  };
}

function loadConfigFile(file) {
  let raw;
  try {
    raw = JSON.parse(fs.readFileSync(file, "utf8"));
  } catch (err) {
    die(`${path.relative(ROOT, file)}: ${err.message}`);
  }
  const missing = missingKeys(raw);
  if (missing.length) die(formatMissing(file, missing));
  return parseConfig(raw);
}

function loadFromDir(dir, name, modeldir) {
  const file = ensureConfigFile(dir);
  return {
    ...loadConfigFile(file),
    name,
    dir: path.relative(ROOT, dir),
    modeldir,
  };
}

function loadCase(name) {
  const dir = path.join(CASES_DIR, name);
  if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) {
    die(`no folder models/cases/${name}/`);
  }
  return loadFromDir(dir, name, path.join("models", "cases", name));
}

function clone(op) {
  return YAML.parse(YAML.stringify(op));
}

// Without a battery section the JST screw goes down through the plate into
// an insert in the bottom, as on the wired case.
function wiredJst(feat) {
  return !feat.battery_section;
}

// A power switch without a battery section sits under a housing on the plate.
function powerHousing(feat) {
  return !feat.battery_section && feat.power_switch;
}

function filterOps(ops, feat) {
  const skip = new Set();
  if (!feat.utility_buttons) UTILITY.forEach((n) => skip.add(n));
  if (!feat.battery_section) BATTERY_SECTION.forEach((n) => skip.add(n));
  if (wiredJst(feat)) skip.add("m2_cover_jst_hole");
  if (feat.trrs_diameter === null) TRRS.forEach((n) => skip.add(n));
  if (feat.tilt_degrees) FEET.forEach((n) => skip.add(n));
  if (!feat.wrist_rest) WRIST.forEach((n) => skip.add(n));
  if (feat.switch_testing_top_plate) MCU_COVER.forEach((n) => skip.add(n));
  FIVEWAY.forEach((n) => skip.add(n));
  MAGNETIC.forEach((n) => skip.add(n));

  const out = [];
  for (const op of ops) {
    const name = op.name;
    if (skip.has(name)) continue;
    const item = clone(op);
    if (wiredJst(feat) && WIRED_NAMES[name]) item.name = WIRED_NAMES[name];
    out.push(item);
  }
  return out;
}

function loadErgogen() {
  return YAML.parse(fs.readFileSync(CONFIG, "utf8"));
}

function unquoteExpressions(text) {
  return text.replace(/: '([A-Za-z][A-Za-z0-9_ +./-]*)'/g, ": $1");
}

function writeGenerated(data) {
  let text = YAML.stringify(data, { lineWidth: 0 });
  text = unquoteExpressions(text);
  fs.writeFileSync(GENERATED, text);
}

function applyUnits(data, feat) {
  data.units.cover_h = feat.cover_h;
  data.units.battery_section_h = feat.battery_section_h;
  data.units.power_wall_span = powerWallSpan();
  data.units.plate_h = feat.plate_h;
  data.units.switch_rebate_h = feat.switch_rebate_h;
  if (feat.mcu_cut) {
    data.units.mcu_cut_l = feat.mcu_cut_l;
    data.units.mcu_cut_w = feat.mcu_cut_w;
    data.units.mcu_cut_offset_l = feat.mcu_cut_offset_l;
    data.units.mcu_cut_offset_w = feat.mcu_cut_offset_w;
  }
  if (feat.mcu_pocket) {
    for (const side of POCKET_SIDES) {
      data.units[`mcu_pocket_${side}`] = feat.mcu_pocket[side];
    }
  }
  if (feat.wrist_rest) {
    data.units.wrist_anchor_len = feat.wrist_rest;
  }
  if (feat.trrs_diameter !== null) {
    data.units.trrs_cut = feat.trrs_diameter;
  }
}

function run(cmd, optional = false) {
  console.log(cmd);
  const res = spawnSync(cmd, {
    shell: true,
    cwd: ROOT,
    stdio: "inherit",
  });
  if (res.status !== 0) {
    if (optional) return false;
    process.exit(res.status || 1);
  }
  return true;
}

function jscad(src, dst) {
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  run(`npx --yes @jscad/cli@1 "${src}" -of stla -o "${dst}"`);
}

function dxfXRange(name) {
  const file = path.join(ROOT, "output", "outlines", `${name}.dxf`);
  if (!fs.existsSync(file)) die(`missing ${path.relative(ROOT, file)}`);
  const lines = fs.readFileSync(file, "utf8").split(/\r?\n/);
  const xs = [];
  for (let i = 0; i < lines.length - 1; i++) {
    if (lines[i].trim() === "10") {
      const x = Number(lines[i + 1].trim());
      if (Number.isFinite(x)) xs.push(x);
    }
  }
  if (!xs.length) die(`no vertices in ${path.relative(ROOT, file)}`);
  return { xmin: Math.min(...xs), xmax: Math.max(...xs) };
}

function scadCrop(feat) {
  if (!feat.crop) return { crop: false };
  return { crop: true, ...feat.crop };
}

function scad(file, defines, dest, optional = false) {
  const flags = Object.entries(defines)
    .map(([k, v]) => {
      if (typeof v === "string") return `-D ${k}=\\"${v}\\"`;
      if (typeof v === "boolean") return `-D ${k}=${v ? "true" : "false"}`;
      if (Array.isArray(v)) return `-D '${k}=${JSON.stringify(v)}'`;
      return `-D ${k}=${v}`;
    })
    .join(" ");
  return run(`${SCAD} --backend=Manifold ${flags} -o "${dest}" "${file}"`, optional);
}

// Height above the underside of the bottom case for a height measured like
// mcu_height: the top of the MCU cover, or of the battery section.
function bottomH(h) {
  return 3 + 2 + 1.8 + h;
}

// Top of the low walls, the ones the magnetic case closer sits on.
const THUMB_KEEP_H = 3 + 1.6 + 1.8;
// The magnetic case closer stays this far clear of what stands higher than the
// low walls it sits on. With a battery section, that is the battery section.
// Without one, it is the wall beside the power switch's housing, and the
// closer gets a cutout of that wall's shape, grown by this much.
const CLOSER_CLEAR = 0.2;
// Length along the case of the stretch of wall beside the power switch's
// housing that stays up (power_wall_keep in config.yaml). It is
// POWER_WALL_KEEP_MARGIN longer at each end than powerHoodSide(), and
// bottom.scad trims it to power_hood_profile.
const POWER_WALL_KEEP_MARGIN = 1;
function powerWallSpan() {
  return mm(2 * (powerHoodSide() + POWER_WALL_KEEP_MARGIN));
}

function generate(feat) {
  const name = feat.name;
  const yaml = loadErgogen();
  applyUnits(yaml, feat);
  const batteryCover = yaml.cases.battery_cover;
  const wristAnchor = yaml.cases.wrist_rest_anchor;
  const top = filterOps(yaml.cases.top, feat);
  const bottom = filterOps(yaml.cases.bottom, feat);
  yaml.cases = {
    [`top_${name}`]: top,
  };
  if (!feat.switch_testing_top_plate) {
    yaml.cases[`bottom_${name}`] = bottom;
  }
  if (feat.wrist_rest && !feat.switch_testing_top_plate) {
    yaml.cases.wrist_rest_anchor = wristAnchor;
  }
  if (feat.battery_section && !feat.switch_testing_top_plate) {
    yaml.cases.battery_cover = batteryCover;
  }
  delete yaml.pcbs;
  writeGenerated(yaml);
  run(`ergogen "${GENERATED}" --output output`);
  fs.rmSync(path.join(ROOT, "output/cases/top.jscad"), { force: true });
  fs.rmSync(path.join(ROOT, "output/cases/bottom.jscad"), { force: true });
}

function buildTop(feat) {
  const dir = feat.dir;
  fs.mkdirSync(path.join(ROOT, dir), { recursive: true });
  jscad(`output/cases/top_${feat.name}.jscad`, path.join(dir, "top_left_raw.stl"));
  for (const side of feat.sides) {
    scad(
      "scripts/openscad/top.scad",
      {
        modeldir: feat.modeldir,
        side,
        battery_section: feat.battery_section,
        power_switch: feat.power_switch,
        trrs: feat.trrs_diameter !== null,
        fiveway: feat.fiveway.includes(side),
        plate_h: feat.plate_h,
        cover_h: feat.cover_h,
        mcu_port_stub_h: MCU_PORT_STUB_H,
        mcu_port_keep_h: mm(pcbTopZ() + MCU_PORT_STUB_H),
        ...portDefines(feat),
        mcu_cut: feat.mcu_cut,
        mcu_cut_depth: feat.mcu_cut_depth,
        mcu_pocket: !!feat.mcu_pocket,
        switch_test: feat.switch_testing_top_plate,
        ...scadCrop(feat),
      },
      path.join(dir, `top_${side}.stl`)
    );
  }
}

function buildBottom(feat) {
  const dir = feat.dir;
  fs.mkdirSync(path.join(ROOT, dir), { recursive: true });
  jscad(
    `output/cases/bottom_${feat.name}.jscad`,
    path.join(dir, "bottom_left_raw.stl")
  );
  const h = bottomH(feat.battery_section_h);
  const tilt = feat.tilt_degrees;
  const range = tilt ? dxfXRange("case_outer") : { xmin: 0, xmax: 0 };
  for (const side of feat.sides) {
    scad(
      "scripts/openscad/bottom.scad",
      {
        modeldir: feat.modeldir,
        side,
        battery_section: feat.battery_section,
        power_switch: feat.power_switch,
        trrs: feat.trrs_diameter !== null,
        fiveway: feat.fiveway.includes(side),
        utility_buttons: feat.utility_buttons,
        bottom_h: h,
        power_walls: powerHousing(feat),
        magnetic: feat.magnetic_case,
        magnet_h: MAGNET_HOLE_H,
        tilt,
        tilt_xmin: range.xmin,
        tilt_xmax: range.xmax,
        mcu_port_keep_h: mm(pcbTopZ() + MCU_PORT_STUB_H),
        ...wristHoles(feat),
        ...portDefines(feat),
        ...scadCrop(feat),
      },
      path.join(dir, `bottom_${side}.stl`)
    );
  }
}

function buildCover(feat) {
  if (!feat.battery_section) return;
  const dir = feat.dir;
  fs.mkdirSync(path.join(ROOT, dir), { recursive: true });
  jscad("output/cases/battery_cover.jscad", path.join(dir, "battery_cover_left_raw.stl"));
  for (const side of feat.sides) {
    const dest = path.join(dir, `battery_cover_${side}.stl`);
    const ok = scad(
      "scripts/openscad/battery.scad",
      { modeldir: feat.modeldir, side, ...scadCrop(feat) },
      dest,
      !!feat.crop
    );
    if (!ok) fs.rmSync(path.join(ROOT, dest), { force: true });
  }
}

function removeFiles(dir, names) {
  for (const name of names) {
    const abs = path.join(ROOT, dir, name);
    if (fs.existsSync(abs)) fs.unlinkSync(abs);
  }
}

function mm(n) {
  return Math.round(n * 1000) / 1000;
}

function ergogenModel(data) {
  const bin = execSync("command -v ergogen", { encoding: "utf8" }).trim();
  const src = path.dirname(fs.realpathSync(bin));
  const prepare = require(path.join(src, "prepare.js"));
  const unitsLib = require(path.join(src, "units.js"));
  const pointsLib = require(path.join(src, "points.js"));
  let config = structuredClone(data);
  config = prepare.unnest(config);
  config = prepare.inherit(config);
  config = prepare.parameterize(config);
  const units = unitsLib.parse(config);
  const points = pointsLib.parse(config.points, units);
  return { units, points };
}

// The wrist rest tubes' axes in the plan, where each magnet goes in.
function wristHoles(feat) {
  if (!feat.wrist_rest) return { wrist_holes: [] };
  const { units, points } = ergogenModel(loadErgogen());
  const names = ["w0", "w1", "w2", "e0", "e1", "e2"];
  return {
    wrist_holes: names.map((n) => {
      const p = points[`wrist_${n}`];
      if (!p) die("wrist rest tubes are missing");
      return [mm(p.x), mm(p.y)];
    }),
    magnet_r: units.magnet_r,
    wrist_tube_z: units.magnet_outer_r,
  };
}

function anchorBrace(feat) {
  const { units, points } = ergogenModel(loadErgogen());
  const west = points.wrist_w2;
  const east = points.wrist_e0;
  if (!west || !east) die("wrist rest tubes are missing");
  if (Math.abs(west.y - east.y) > 0.05) {
    die("wrist rest tubes are not in a straight row");
  }
  const length = feat.wrist_rest;
  const height = length - WRIST_BRACE_GAP;
  const width = east.x - west.x;
  return {
    honey_cx: mm((west.x + east.x) / 2),
    honey_cy: mm(west.y - (length + WRIST_BRACE_GAP) / 2),
    honey_w: mm(width),
    honey_h: mm(height),
    honey_pitch: WRIST_BRACE_PITCH,
    honey_wall: WRIST_BRACE_WALL,
    honey_z: mm(2 * units.magnet_outer_r),
  };
}

function buildAnchor(feat) {
  const dir = feat.dir;
  const stale = ["wrist_rest_anchor_left.stl", "wrist_rest_anchor_right.stl"];
  if (!feat.wrist_rest) {
    removeFiles(dir, ["wrist_rest_anchor.stl", ...stale]);
    return;
  }
  fs.mkdirSync(path.join(ROOT, dir), { recursive: true });
  jscad(
    "output/cases/wrist_rest_anchor.jscad",
    path.join(dir, "wrist_rest_anchor_raw.stl")
  );
  const dest = path.join(dir, "wrist_rest_anchor.stl");
  const ok = scad(
    "scripts/openscad/wrist_rest_anchor.scad",
    {
      modeldir: feat.modeldir,
      ...anchorBrace(feat),
      ...wristHoles(feat),
      ...scadCrop(feat),
    },
    dest,
    !!feat.crop
  );
  if (!ok) fs.rmSync(path.join(ROOT, dest), { force: true });
  removeFiles(dir, stale);
}

function buildCloser(feat) {
  if (!feat.magnetic_case) return;
  const dir = feat.dir;
  fs.mkdirSync(path.join(ROOT, dir), { recursive: true });
  // Each half of the closer runs from the low walls up to the top of the MCU
  // cover, where the two halves of the case meet. Over the battery section it
  // starts at the section's top instead.
  const cut = mm(bottomH(feat.cover_h) - THUMB_KEEP_H);
  const batteryRise = mm(bottomH(feat.battery_section_h) - THUMB_KEEP_H);
  const dest = path.join(dir, "magnetic_case_closer.stl");
  const ok = scad(
    "scripts/openscad/closer.scad",
    {
      thumb_cut_h: cut,
      magnet_h: MAGNET_HOLE_H,
      battery_section: feat.battery_section,
      battery_rise: batteryRise,
      battery_cut_h: feat.battery_section ? mm(cut - batteryRise) : 0,
      power_walls: powerHousing(feat),
      low_wall_h: THUMB_KEEP_H,
      clear: CLOSER_CLEAR,
      ...portDefines(feat),
      ...scadCrop(feat),
    },
    dest,
    !!feat.crop
  );
  if (!ok) fs.rmSync(path.join(ROOT, dest), { force: true });
}

function cleanupRaw(feat) {
  for (const f of [
    path.join(feat.dir, "top_left_raw.stl"),
    path.join(feat.dir, "bottom_left_raw.stl"),
    path.join(feat.dir, "battery_cover_left_raw.stl"),
    path.join(feat.dir, "wrist_rest_anchor_raw.stl"),
  ]) {
    const abs = path.join(ROOT, f);
    if (fs.existsSync(abs)) fs.unlinkSync(abs);
  }
}

function partsFor(mode, feat) {
  if (feat.switch_testing_top_plate) return ["top"];
  const parts =
    mode === "top" ? ["top"] : mode === "bottom" ? ["bottom"] : ["top", "bottom"];
  if (feat.battery_section) parts.push("cover");
  if (feat.magnetic_case) parts.push("closer");
  if (mode !== "top") parts.push("anchor");
  return parts;
}

function buildFeat(feat, parts) {
  generate(feat);
  if (parts.includes("top")) buildTop(feat);
  if (parts.includes("bottom")) buildBottom(feat);
  if (parts.includes("cover")) buildCover(feat);
  if (parts.includes("closer")) buildCloser(feat);
  if (parts.includes("anchor")) buildAnchor(feat);
  cleanupRaw(feat);
}

function loadWatch(folder) {
  const dir = path.join(WATCH_DIR, folder);
  return loadFromDir(dir, folder, path.join("watch", folder));
}

function collectConfigErrors(names) {
  const errors = [];
  for (const name of names) {
    const file = path.join(CASES_DIR, name, "config.json");
    if (!fs.existsSync(file)) continue;
    let raw;
    try {
      raw = JSON.parse(fs.readFileSync(file, "utf8"));
    } catch (err) {
      errors.push(`${path.relative(ROOT, file)}: ${err.message}`);
      continue;
    }
    const missing = missingKeys(raw);
    if (missing.length) errors.push(formatMissing(file, missing));
  }
  if (errors.length) die(errors.join("\n\n"));
}

function main() {
  const arg = process.argv[2];
  if (arg === "-h" || arg === "--help") {
    usage();
    return;
  }
  if (arg === "--ensure-watch") {
    const folder = process.argv[3] || "default";
    ensureConfigFile(path.join(WATCH_DIR, folder));
    return;
  }
  if (arg === "--watch") {
    const folder = process.argv[3];
    const part = process.argv[4];
    if (!folder) {
      console.log("\n=== watch ergogen ===");
      run("ergogen .");
      return;
    }
    if (part && part !== "top" && part !== "bottom") {
      die("watch: top or bottom");
    }
    const mode = part || "";
    console.log(`\n=== watch ${folder} ${mode || "both"} ===`);
    const feat = loadWatch(folder);
    buildFeat(feat, partsFor(mode, feat));
    run("ergogen .");
    return;
  }

  const names = arg ? [arg] : listCases();
  if (!names.length) die("no folders in models/cases/");
  for (const name of names) {
    const dir = path.join(CASES_DIR, name);
    if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) {
      die(`no folder models/cases/${name}/`);
    }
    ensureConfigFile(dir);
  }
  collectConfigErrors(names);
  for (const name of names) {
    console.log(`\n=== ${name} ===`);
    const feat = loadCase(name);
    buildFeat(feat, partsFor("case", feat));
  }
}

main();
