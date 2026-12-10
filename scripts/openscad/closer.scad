$fn = 64;
include <crop.scad>
include <magnet.scad>
dxf = "../../output/outlines";
// Each half of the closer, from the top of the low walls up to the top of the
// MCU cover, where the two halves of the case meet.
thumb_cut_h = 10.4;
magnet_h = 4.4;  // MAGNET_HOLE_H in case.js
// The closer runs from magnet to magnet, all the way round from the magnet in
// the north wall's bend by the MCU cover to the one south of it, and ends in
// their bosses, leaving a short gap before the MCU cover. With a battery
// section, the full height also ends in the boss of the magnet south-west of
// the battery section, leaving a short gap there too. From there the closer
// runs over the battery section, battery_cut_h thick in each half, along its
// walls and along the north wall over the JST hood, and back up to full height
// on the north wall past it.
battery_section = true;
// How far the battery section stands above the low walls. 0 for battery_cut_h
// leaves the battery section out, so the closer is in two parts.
battery_rise = 6.4;
battery_cut_h = 4;
// Above 0, how far the wall beside the power switch's housing stands above the
// other low walls. Its ends round down with radius wall_fillet (fillet_cut in
// bottom.scad). The closer gets a cutout of its shape, grown by clear.
power_wall_rise = 0;
// How far the closer stays clear of the battery section and the power switch
// wall (CLOSER_CLEAR in case.js).
clear = 0.2;
wall_fillet = 3;  // WALL_FILLET in case.js

module o(name) import(str(dxf, "/", name, ".dxf"));

// The battery section and the JST hood's lid: what the battery cover covers.
module battery_section_xy() {
    o("battery_block");
    o("jst_cover_lid");
}

module case_walls_xy() {
    difference() {
        o("case_outer");
        o("case_inner");
    }
}

// The full height: the low walls, cut off across the end magnets' centres
// (closer_end_* in config.yaml) and clear of the battery section. The bosses,
// added in half(), round the ends off.
module walls_xy() {
    difference() {
        case_walls_xy();
        offset(delta = 0.2) o("mcu_cover_block");
        o("closer_end_mcu_south");
        o("closer_end_mcu_north");
        if (battery_section) {
            o("closer_end_battery");
            offset(delta = clear) battery_section_xy();
        }
    }
}

// Over the battery section: its walls without the screw pillars, and the
// north wall over the JST hood. At the south-west it reaches back over the
// gap into the last magnet's boss, and at the north-east 1 mm into the full
// height, so the parts hold together.
module battery_xy() {
    o("battery_ring");
    difference() {
        intersection() {
            case_walls_xy();
            union() {
                o("closer_end_battery");
                offset(delta = clear + 1) o("jst_cover_lid");
            }
        }
        o("battery_shape");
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
    r = wall_fillet + clear;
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

module half() {
    difference() {
        union() {
            linear_extrude(thumb_cut_h) walls_xy();
            linear_extrude(thumb_cut_h) o("magnet_boss");
            if (battery_section && battery_cut_h > 0)
                translate([0, 0, battery_rise])
                    linear_extrude(battery_cut_h)
                        battery_xy();
        }
        translate([0, 0, -0.1])
            linear_extrude(magnet_h + 0.2)
                o("magnet_hole");
        mirror([0, 0, 1]) magnet_mouths("magnet_hole");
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
