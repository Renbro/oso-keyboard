$fn = 64;
include <crop.scad>
dxf = "../../output/outlines";
side = "left";
thumb_cut_h = 7.6;

module o(name) import(str(dxf, "/", name, ".dxf"));

module part() {
    linear_extrude(thumb_cut_h) o("thumb_south_walls");
}

if (side == "right") mirror([1, 0, 0]) cropped() part();
else cropped() part();
