$fn = 64;
include <crop.scad>
dxf = "../../output/outlines";
side = "left";
modeldir = "models/cases/unsafe_combined";
battery_section = true;
power_switch = true;
trrs = true;
utility_buttons = true;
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

module mcu_wall_xy() {
    intersection() {
        difference() {
            offset(delta = 0.2) o("case_outer");
            offset(delta = -0.2) o("case_inner");
        }
        offset(delta = 0.2) o("mcu_cover_block");
    }
}

module thumb_low_xy() {
    offset(delta = 0.2) o("thumb_south_walls");
}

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

function tilt_hmax() = (tilt_xmax - tilt_xmin) * tan(tilt) + 2;

module tilt_desk(z0 = 0) {
    translate([tilt_xmin, -400, 0])
        rotate([0, tilt, 0])
            translate([-80, 0, z0])
                cube([800, 800, 800]);
}

module tilt_extrude(hmax, ztop) {
    translate([0, 0, -hmax])
        linear_extrude(hmax + ztop)
            children();
}

module tilt_fill() {
    union() {
        o("case_outer");
        if (battery_section) o("battery_block");
        if (magnetic) {
            o("magnet_boss_high");
            o("magnet_boss_low");
        }
    }
}

module tilt_wedge() {
    hmax = tilt_hmax();
    wired_jst = !battery_section && !power_switch;
    difference() {
        intersection() {
            tilt_extrude(hmax, 0.2) tilt_fill();
            tilt_desk();
        }
        tilt_extrude(hmax + 0.1, 0.2)
            offset(delta = tilt_well_r - cover_hole_r)
                o(wired_jst ? "m2_cover_mcu_hole_clear" : "m2_cover_hole_clear");
    }
}

module tilt_feet() {
    translate([tilt_xmin, 0, 0])
        rotate([0, tilt, 0])
            translate([-tilt_xmin, 0, 0])
                linear_extrude(1.05)
                    o("feet");
}

module magnet_boss(name, ztop) {
    if (tilt) {
        hmax = tilt_hmax();
        intersection() {
            tilt_extrude(hmax, ztop) o(name);
            tilt_desk();
            translate([-400, -400, -hmax - 1])
                cube([800, 800, hmax + ztop + 1]);
        }
    } else {
        linear_extrude(ztop) o(name);
    }
}

module part() {
    difference() {
        union() {
            difference() {
                import(str("../../", modeldir, "/bottom_left_raw.stl"), convexity = 12);
                translate([0, 0, thumb_keep_h])
                    linear_extrude(bottom_h - thumb_keep_h + 0.05)
                        thumb_low_xy();
                fillet_cut("thumb_south_walls", "thumb_fillet_east", bottom_h);
                fillet_cut("thumb_south_walls", "thumb_fillet_sw", bottom_h);
                for (n = cover_names) mcu_cone(n);
                translate([0, 0, mcu_port_keep_h])
                    linear_extrude(bottom_h - mcu_port_keep_h + 0.05)
                        mcu_wall_xy();
                port_cut("usb_port_cut", usb_cut_h, usb_center_z);
                if (trrs)
                    port_cut("trrs_port_cut", trrs_cut_h, trrs_center_z);
                port_cut("reset_port_cut", reset_cut_h, reset_center_z);
            }
            if (magnetic) {
                magnet_boss("magnet_boss_high", bottom_h);
                magnet_boss("magnet_boss_low", thumb_keep_h);
            }
            if (tilt) tilt_wedge();
        }
        if (tilt)
            tilt_feet();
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

module placed() {
    if (tilt) {
        translate([tilt_xmin, 0, 0])
            rotate([0, -tilt, 0])
                translate([-tilt_xmin, 0, 0])
                    children();
    } else children();
}

module utility_diode_pocket() {
    translate([0, 0, 1.5])
        linear_extrude(1.5)
            o(side == "right" ? "diode_pockets_utility_right" : "diode_pockets_utility");
}

module with_utility_diode() {
    if (utility_buttons) {
        difference() {
            children();
            utility_diode_pocket();
        }
    } else children();
}

// Right solid is an X mirror of the left. The right diode footprint does not
// follow that mirror (resist keeps it north of the button), so its pocket is
// cut from the right-hand outline after the mirror.
if (side == "right") with_utility_diode() mirror([1, 0, 0]) placed() cropped() part();
else with_utility_diode() placed() cropped() part();
