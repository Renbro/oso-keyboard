$fn = 64;
include <crop.scad>
include <magnet.scad>
dxf = "../../output/outlines";
thumb_cut_h = 7.6;
magnet_h = 4.4;  // MAGNET_HOLE_H in case.js
// The closer runs from magnet to magnet and ends in the last one's boss on
// each side, leaving a short gap in the wall before the blocks. With a
// battery section it runs along the low walls, from the magnet below the
// battery section to the one south of the MCU cover. Without one there are no
// high walls, so it starts at the magnet in the north wall's bend by the MCU
// cover and goes all the way round, and the magnets that would sit in the
// high walls are in it too.
high_walls = true;
// Above 0, how far the wall beside the power switch's housing stands above the
// other low walls. Its ends round down with radius wall_fillet (fillet_cut in
// bottom.scad). The closer gets a cutout of its shape, grown by power_clear.
power_wall_rise = 0;
power_clear = 0.2;
wall_fillet = 3;  // WALL_FILLET in case.js

module o(name) import(str(dxf, "/", name, ".dxf"));

// The walls, cut off across the end magnets' centres (closer_end_* in
// config.yaml). The bosses, added in half(), round the ends off.
module walls_xy() {
    difference() {
        if (high_walls) o("thumb_south_walls");
        else
            difference() {
                o("case_outer");
                o("case_inner");
                offset(delta = 0.2) o("mcu_cover_block");
            }
        o("closer_end_mcu_south");
        if (high_walls) o("closer_end_battery");
        else o("closer_end_mcu_north");
    }
}

// The power switch wall's flat top, from where its ends start to round down.
// In bottom.scad, fillet_keep rounds them around a 0.02 mm slab from 0.03
// short of wall_fillet from the lower walls; power_wall_cutout does the same.
module power_flat_xy() {
    difference() {
        o("case_outer");
        o("case_inner");
        offset(delta = wall_fillet - 0.03) o("power_wall_cut");
    }
}

module power_wall_cutout() {
    r = wall_fillet + power_clear;
    z0 = power_wall_rise - wall_fillet;  // where the rounding starts
    translate([0, 0, -0.1])
        linear_extrude(max(z0, 0) + 0.1)
            offset(delta = r) power_flat_xy();
    translate([0, 0, z0])
        minkowski() {
            linear_extrude(0.02) power_flat_xy();
            sphere(r = r);
        }
}

module holes_xy() {
    o("magnet_hole_low");
    if (!high_walls) o("magnet_hole_high");
}

module half() {
    difference() {
        union() {
            linear_extrude(thumb_cut_h) walls_xy();
            linear_extrude(thumb_cut_h) o("magnet_boss_low");
            if (!high_walls) linear_extrude(thumb_cut_h) o("magnet_boss_high");
        }
        translate([0, 0, -0.1])
            linear_extrude(magnet_h + 0.2)
                holes_xy();
        mirror([0, 0, 1]) magnet_mouths("magnet_hole_low");
        if (!high_walls) mirror([0, 0, 1]) magnet_mouths("magnet_hole_high");
        if (power_wall_rise > 0) power_wall_cutout();
    }
}

module part() {
    union() {
        half();
        translate([0, 0, 2 * thumb_cut_h])
            mirror([0, 0, 1])
                half();
    }
}

cropped() part();
