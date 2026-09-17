$fn = 64;
dxf = "../output/outlines";
side = "left";
mcu_screws = ["n", "s"];

module o(name) import(str(dxf, "/", name, ".dxf"));

module mcu_cone(name) {
    hull() {
        linear_extrude(0.02) o(str("m2_mcu_", name, "_csk"));
        translate([0, 0, 1.2]) linear_extrude(0.02) o(str("m2_mcu_", name, "_hole"));
    }
}

module part() {
    difference() {
        import("../cases/bottom_left_raw.stl", convexity = 12);
        for (s = mcu_screws) mcu_cone(s);
    }
}

if (side == "right") mirror([1, 0, 0]) part();
else part();