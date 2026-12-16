$fn = 64;
include <crop.scad>
include <ports.scad>
dxf = "../../output/outlines";
plate_h = 1.8;
cover_h = 7.2;
csk_h = 0.8;
side = "left";
modeldir = "models/cases/unsafe_combined";
battery_section = true;
power_switch = true;
trrs = true;
// The 5-way switch on this half.
fiveway = true;
fiveway_pad_rebate_h = 1.2;  // in config.yaml
mcu_port_stub_h = 3;
mcu_port_top_h = plate_h + cover_h - mcu_port_stub_h;
// Wall seam, from the desk. The bottom keeps its walls up to here.
mcu_port_keep_h = 7.6;
// Desk height of this part's z = 0.
top_base_z = mcu_port_keep_h - mcu_port_stub_h;
mcu_cut = true;
mcu_cut_depth = 2.5;
mcu_pocket = false;
// The switch test top: no MCU cover, and none of the plate under it or east
// of it, where the PCB reaches past the cover.
switch_test = false;
// Without a battery section the JST screw comes down through the plate.
plate_names = !battery_section
    ? ["nw", "s", "se", "sw", "jst"]
    : ["nw", "s", "se", "sw"];
power_housing = !battery_section && power_switch;

module o(name) import(str(dxf, "/", name, ".dxf"));

module mcu_wall_xy() {
    intersection() {
        difference() {
            o("case_outer");
            o("case_inner");
        }
        o("mcu_cover_block");
    }
}

module cone(name) {
    hull() {
        translate([0, 0, plate_h - 0.02])
            linear_extrude(0.02) o(str("m2_plate_", name, "_csk"));
        translate([0, 0, plate_h - csk_h])
            linear_extrude(0.02) o(str("m2_plate_", name, "_hole"));
    }
}

// A raised housing over the power switch, from power_housing_back behind it
// to the plate's edge, shaped like the wall beside it in the bottom
// (power_hood_profile), so the two line up. From the switch's middle back,
// both sides, rounded top edges and all, slant in by power_housing_slant, so
// the left one stays clear of the middle column's top key.
module power_housing_solid() {
    h = power_wall_h - top_base_z;
    len = 20;
    b = power_housing_back;
    intersection() {
        translate([0, 0, -top_base_z]) {
            power_hood(0, len - b);
            hull() {
                power_hood(-0.01, 0);
                power_hood(-b, -b + 0.01, 0, power_housing_slant);
            }
        }
        linear_extrude(h + 1) o("plate_outline");
    }
}

// Room for the switch body, its tabs and its terminal pads, open to the wall.
module power_housing_cavity() {
    translate([power_x, power_y, 0]) rotate([0, 0, power_rot])
        translate([-power_cavity_half_w, -power_cavity_back, -1])
            cube([2 * power_cavity_half_w, 20, power_cavity_top - top_base_z + 1]);
}

module part() {
    difference() {
        union() {
            import(str("../../", modeldir, "/top_left_raw.stl"), convexity = 16);
            if (!switch_test)
                translate([0, 0, mcu_port_stub_h])
                    linear_extrude(mcu_port_top_h)
                        mcu_wall_xy();
            if (power_housing) power_housing_solid();
        }
        if (switch_test)
            translate([0, 0, -1]) linear_extrude(100) hull() {
                o("mcu_cover_block");
                translate([50, 0]) o("mcu_cover_block");
            }
        if (power_housing) power_housing_cavity();
        if (fiveway) {
            translate([0, 0, -1]) linear_extrude(15) o("fiveway_hole");
            translate([0, 0, -1])
                linear_extrude(fiveway_pad_rebate_h + 1) o("fiveway_pad_rebates");
        }
        for (n = plate_names) cone(n);
        // The part of each port opening above the seam.
        translate([0, 0, -top_base_z])
            port_slices(mcu_port_keep_h - 0.05, 100, trrs);
        // The display module is not mirrored on the right half. Its outlines
        // are pre-flipped in X so the mirror below puts them back.
        // Window: down from the top face. Past the 2.5 mm ceiling this enters
        // the walls.
        if (mcu_cut)
            translate([0, 0, plate_h + cover_h - mcu_cut_depth])
                linear_extrude(mcu_cut_depth + 0.3)
                    o(side == "right" ? "mcu_cut_right" : "mcu_cut");
        // Pocket: from the bottom of the window down through the whole part,
        // walls included, so the module's header end and the north overhang
        // over the USB port have room.
        if (mcu_cut && mcu_pocket)
            translate([0, 0, -1])
                linear_extrude(plate_h + cover_h - mcu_cut_depth + 1.01)
                    o(side == "right" ? "mcu_pocket_right" : "mcu_pocket");
    }
}

if (side == "right") mirror([1, 0, 0]) cropped() part();
else cropped() part();
