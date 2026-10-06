$fn = 64;
include <crop.scad>
dxf = "../../output/outlines";
side = "left";
modeldir = "models/cases/unsafe_combined";
battery_section = true;
power_switch = true;
trrs = true;
cover_names = (battery_section || power_switch) ? ["n", "s", "jst"] : ["n", "s"];
bottom_h = 14;
thumb_keep_h = 6.4;
magnetic = false;
magnet_h_high = 4.2;
magnet_h_low = 4.2;
wall_fillet = 3;
mcu_port_keep_h = 8;
usb_cut_h = 5.2;
trrs_cut_h = 7;
reset_cut_h = 5.5;
usb_center_z = 9.6;
trrs_center_z = 7.1;
reset_center_z = 6.35;
tilt = 0;
tilt_xmin = 0;
tilt_xmax = 0;
tilt_well_r = 5;
cover_hole_r = 1.1;

module o(name) import(str(dxf, "/", name, ".dxf"));

module mcu_cone(name) {
    hull() {
        linear_extrude(0.02) o(str("m2_cover_", name, "_csk"));
        translate([0, 0, 1.2]) linear_extrude(0.02) o(str("m2_cover_", name, "_hole"));
    }
}

module taller_xy(cutname) {
    difference() {
        o("case_outer");
        o("case_inner");
        o(cutname);
    }
}

module fillet_xy(cutname, clipname) {
    intersection() {
        offset(delta = wall_fillet + 0.2) o(cutname);
        offset(delta = 0.5) taller_xy(cutname);
        o(clipname);
    }
}

module fillet_rabbet(cutname, clipname, z_top) {
    translate([0, 0, z_top - wall_fillet])
        linear_extrude(wall_fillet + 0.1)
            fillet_xy(cutname, clipname);
}

module fillet_keep(cutname, clipname, z_top) {
    r = wall_fillet;
    intersection() {
        translate([0, 0, z_top - r])
            minkowski() {
                linear_extrude(0.02)
                    intersection() {
                        difference() {
                            offset(delta = r + 0.03) o(cutname);
                            offset(delta = r - 0.03) o(cutname);
                        }
                        offset(delta = 0.5) taller_xy(cutname);
                        o(clipname);
                    }
                sphere(r = r, $fn = 64);
            }
        fillet_rabbet(cutname, clipname, z_top);
    }
}

module fillet_cut(cutname, clipname, z_top) {
    difference() {
        fillet_rabbet(cutname, clipname, z_top);
        fillet_keep(cutname, clipname, z_top);
    }
}

module port_cut(name, h, center) {
    z0 = center - h / 2;
    z1 = min(center + h / 2, mcu_port_keep_h);
    translate([0, 0, z0])
        linear_extrude(z1 - z0 + 0.05)
            o(name);
}

module tilt_wedge() {
    hmax = (tilt_xmax - tilt_xmin) * tan(tilt) + 2;
    wired_jst = !battery_section && !power_switch;
    difference() {
        intersection() {
            translate([0, 0, -hmax])
                linear_extrude(hmax)
                    o("case_outer");
            translate([tilt_xmin, -400, 0])
                rotate([0, tilt, 0])
                    translate([-80, 0, 0])
                        cube([800, 800, 800]);
        }
        translate([0, 0, -hmax - 0.1])
            linear_extrude(hmax + 0.3)
                offset(delta = tilt_well_r - cover_hole_r)
                    o(wired_jst ? "m2_cover_mcu_hole_clear" : "m2_cover_hole_clear");
        if (battery_section)
            translate([0, 0, -hmax - 0.1])
                linear_extrude(hmax + 0.2)
                    o("battery_shape");
    }
}

module part() {
    difference() {
        union() {
            difference() {
                import(str("../../", modeldir, "/bottom_left_raw.stl"), convexity = 12);
                fillet_cut("thumb_south_walls", "thumb_fillet_east", bottom_h);
                fillet_cut("thumb_south_walls", "thumb_fillet_sw", bottom_h);
                for (n = cover_names) mcu_cone(n);
                port_cut("usb_port_cut", usb_cut_h, usb_center_z);
                if (trrs)
                    port_cut("trrs_port_cut", trrs_cut_h, trrs_center_z);
                port_cut("reset_port_cut", reset_cut_h, reset_center_z);
            }
            if (magnetic) {
                linear_extrude(bottom_h) o("magnet_boss_high");
                linear_extrude(thumb_keep_h) o("magnet_boss_low");
            }
            if (tilt) tilt_wedge();
        }
        if (magnetic) {
            if (!tilt)
                linear_extrude(1) o("feet");
            translate([0, 0, bottom_h - magnet_h_high])
                linear_extrude(magnet_h_high + 0.2)
                    o("magnet_hole_high");
            translate([0, 0, thumb_keep_h - magnet_h_low])
                linear_extrude(magnet_h_low + 0.2)
                    o("magnet_hole_low");
        }
    }
}

if (side == "right") mirror([1, 0, 0]) cropped() part();
else cropped() part();
