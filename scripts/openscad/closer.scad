$fn = 64;
include <crop.scad>
dxf = "../../output/outlines";
side = "left";
thumb_cut_h = 7.6;
magnet_h_closer = 4.2;

module o(name) import(str(dxf, "/", name, ".dxf"));

module part() {
    difference() {
        union() {
            linear_extrude(thumb_cut_h) o("thumb_south_walls");
            linear_extrude(thumb_cut_h) o("magnet_boss_low");
        }
        translate([0, 0, -0.1])
            linear_extrude(magnet_h_closer + 0.2)
                o("magnet_hole_low");
    }
}

if (side == "right") mirror([1, 0, 0]) cropped() part();
else cropped() part();
