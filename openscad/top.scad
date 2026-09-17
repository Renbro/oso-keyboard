$fn = 64;
dxf = "../output/outlines";
plate_h = 1.8;
csk_h = 0.8;
side = "left";
// Removed thumb_e and thumb_w, replaced with se and sw to match your new layout
names = ["nw", "n", "ne", "se", "sw"];

module o(name) import(str(dxf, "/", name, ".dxf"));

module cone(name) {
    hull() {
        translate([0, 0, plate_h - 0.02])
            linear_extrude(0.02) o(str("m2_csk_", name));
        translate([0, 0, plate_h - csk_h])
            linear_extrude(0.02) o(str("m2_hole_", name));
    }
}

module part() {
    difference() {
        import("../cases/top_left_raw.stl", convexity = 16);
        for (n = names) cone(n);
    }
}

if (side == "right") mirror([1, 0, 0]) part();
else part();