$fn = 64;
dxf = "../output/outlines";
side = "left";

module o(name) import(str(dxf, "/", name, ".dxf"));

module part() {
    difference() {
        import("../cases/bottom_left_raw.stl", convexity = 12);
        hull() {
            linear_extrude(0.02) o("mcu_csk_bottom");
            translate([0, 0, 1.2]) linear_extrude(0.02) o("mcu_screw_clear");
        }
    }
}

if (side == "right") mirror([1, 0, 0]) part();
else part();