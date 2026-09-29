$fn = 64;
dxf = "../output/outlines";
side = "left";
cover_h = 1.5;
csk_h = 1.2;

module o(name) import(str(dxf, "/", name, ".dxf"));

module cone() {
    hull() {
        translate([0, 0, cover_h - 0.02])
            linear_extrude(0.02) o("m2_battery_csk");
        translate([0, 0, cover_h - csk_h])
            linear_extrude(0.02) o("m2_battery_hole");
    }
}

module part() {
    difference() {
        import("../models/battery_cover/cover_left_raw.stl", convexity = 16);
        cone();
    }
}

if (side == "right") mirror([1, 0, 0]) part();
else part();
