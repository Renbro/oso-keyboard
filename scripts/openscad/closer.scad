$fn = 64;
include <crop.scad>
include <magnet.scad>
dxf = "../../output/outlines";
thumb_cut_h = 7.6;
magnet_h_closer = 4.2;
// The closer runs from magnet to magnet and ends in the last one's boss on
// each side, leaving a short gap in the wall before the blocks. With a
// battery section it runs along the low walls, from the magnet below the
// battery section to the one south of the MCU cover. Without one there are no
// high walls, so it starts at the magnet in the north wall's bend by the MCU
// cover and goes all the way round, and the magnets that would sit in the
// high walls are in it too.
high_walls = true;
// Above 0, a notch this deep over the wall beside the power switch's housing,
// which stands higher than the other low walls.
power_notch_h = 0;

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
            linear_extrude(magnet_h_closer + 0.2)
                holes_xy();
        mirror([0, 0, 1]) magnet_mouths("magnet_hole_low");
        if (!high_walls) mirror([0, 0, 1]) magnet_mouths("magnet_hole_high");
        if (power_notch_h > 0)
            translate([0, 0, -0.1])
                linear_extrude(power_notch_h + 0.1)
                    o("power_wall_keep");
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
