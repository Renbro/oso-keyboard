$fn = 64;
dxf = "../output/outlines";
side = "left";
variant = "unsafe_combined";
cover_names = (variant == "wired") ? ["n", "s"] : ["n", "s", "jst"];
bottom_h = 14;
wall_fillet = 3;
mcu_port_keep_h = 8;
usb_cut_h = 5.2;
trrs_cut_h = 7;
reset_cut_h = 5.5;
usb_center_z = 9.6;
trrs_center_z = 7.1;
reset_center_z = 6.35;

module o(name) import(str(dxf, "/", name, ".dxf"));

module mcu_cone(name) {
    hull() {
        linear_extrude(0.02) o(str("m2_cover_", name, "_csk"));
        translate([0, 0, 1.2]) linear_extrude(0.02) o(str("m2_cover_", name, "_hole"));
    }
}

module tall_wall_xy() {
    difference() {
        o("case_outer");
        o("case_inner");
        o("thumb_south_walls");
    }
}

module fillet_clip() {
    union() {
        o("thumb_fillet_east");
        o("thumb_fillet_west");
    }
}

module fillet_xy() {
    intersection() {
        offset(delta = wall_fillet + 0.2) o("thumb_south_walls");
        offset(delta = 0.5) tall_wall_xy();
        fillet_clip();
    }
}

module fillet_rabbet() {
    translate([0, 0, bottom_h - wall_fillet])
        linear_extrude(wall_fillet + 0.1)
            fillet_xy();
}

module fillet_keep() {
    r = wall_fillet;
    intersection() {
        translate([0, 0, bottom_h - r])
            minkowski() {
                linear_extrude(0.02)
                    intersection() {
                        difference() {
                            offset(delta = r + 0.03) o("thumb_south_walls");
                            offset(delta = r - 0.03) o("thumb_south_walls");
                        }
                        offset(delta = 0.5) tall_wall_xy();
                        fillet_clip();
                    }
                sphere(r = r, $fn = 64);
            }
        fillet_rabbet();
    }
}

module port_cut(name, h, center) {
    z0 = center - h / 2;
    z1 = min(center + h / 2, mcu_port_keep_h);
    translate([0, 0, z0])
        linear_extrude(z1 - z0 + 0.05)
            o(name);
}

module part() {
    difference() {
        import(str("../models/", variant, "/bottom_left_raw.stl"), convexity = 12);
        difference() {
            fillet_rabbet();
            fillet_keep();
        }
        for (n = cover_names) mcu_cone(n);
        port_cut("usb_port_cut", usb_cut_h, usb_center_z);
        if (variant != "wireless")
            port_cut("trrs_port_cut", trrs_cut_h, trrs_center_z);
        port_cut("reset_port_cut", reset_cut_h, reset_center_z);
    }
}

if (side == "right") mirror([1, 0, 0]) part();
else part();
