$fn = 64;
include <crop.scad>
dxf = "../../output/outlines";
plate_h = 1.8;
csk_h = 0.8;
side = "left";
modeldir = "models/cases/unsafe_combined";
battery_section = true;
power_switch = true;
plate_names = (!battery_section && !power_switch)
    ? ["nw", "s", "se", "sw", "jst"]
    : ["nw", "s", "se", "sw"];

module o(name) import(str(dxf, "/", name, ".dxf"));

module cone(name) {
    hull() {
        translate([0, 0, plate_h - 0.02])
            linear_extrude(0.02) o(str("m2_plate_", name, "_csk"));
        translate([0, 0, plate_h - csk_h])
            linear_extrude(0.02) o(str("m2_plate_", name, "_hole"));
    }
}

module part() {
    difference() {
        import(str("../../", modeldir, "/top_left_raw.stl"), convexity = 16);
        for (n = plate_names) cone(n);
    }
}

if (side == "right") mirror([1, 0, 0]) cropped() part();
else cropped() part();
