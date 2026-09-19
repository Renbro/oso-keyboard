$fn = 64;
dxf = "../output/outlines";
side = "left";

module o(name) import(str(dxf, "/", name, ".dxf"));

module mcu_cone() {
    hull() {
        linear_extrude(0.02) o("m2_mcu_csk");
        translate([0, 0, 1.2]) linear_extrude(0.02) o("m2_mcu_hole");
    }
}

module part() {
    difference() {
        import("../cases/bottom_left_raw.stl", convexity = 12);
        mcu_cone();
    }
}

if (side == "right") mirror([1, 0, 0]) part();
else part();