$fn = 64;
dxf = "../output/outlines";
plate_h = 1.8;
csk_h = 0.8;
side = "left";
variant = "unsafe_combined";
plate_names = (variant == "wired")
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
        import(str("../models/", variant, "/top_left_raw.stl"), convexity = 16);
        for (n = plate_names) cone(n);
    }
}

if (side == "right") mirror([1, 0, 0]) part();
else part();
