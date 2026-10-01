$fn = 64;
include <crop.scad>
dxf = "../../output/outlines";
side = "left";
modeldir = "cases/unsafe_combined";
cover_h = 1.5;
csk_h = 1.2;
battery_names = ["sw", "ne"];

module o(name) import(str(dxf, "/", name, ".dxf"));

module cone(name) {
    hull() {
        translate([0, 0, cover_h - 0.02])
            linear_extrude(0.02) o(str("m2_battery_", name, "_csk"));
        translate([0, 0, cover_h - csk_h])
            linear_extrude(0.02) o(str("m2_battery_", name, "_hole"));
    }
}

module part() {
    difference() {
        import(str("../../models/", modeldir, "/battery_cover_left_raw.stl"), convexity = 16);
        for (n = battery_names) cone(n);
    }
}

if (side == "right") mirror([1, 0, 0]) cropped() part();
else cropped() part();
