$fn = 64;
include <crop.scad>
include <magnet.scad>
dxf = "../../output/outlines";
thumb_cut_h = 7.6;
magnet_h_closer = 4.2;

module o(name) import(str(dxf, "/", name, ".dxf"));

module half() {
    difference() {
        union() {
            linear_extrude(thumb_cut_h) o("thumb_south_walls");
            linear_extrude(thumb_cut_h) o("magnet_boss_low");
        }
        translate([0, 0, -0.1])
            linear_extrude(magnet_h_closer + 0.2)
                o("magnet_hole_low");
        mirror([0, 0, 1]) magnet_mouths("magnet_hole_low");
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
