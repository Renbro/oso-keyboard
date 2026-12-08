$fn = 64;
include <crop.scad>
include <ports.scad>
include <magnet.scad>
dxf = "../../output/outlines";
side = "left";
modeldir = "models/cases/unsafe_combined";
battery_section = true;
power_switch = true;
trrs = true;
// The 5-way switch on this half.
fiveway = true;
utility_buttons = true;
// Without a battery section the JST screw comes from the top instead.
cover_names = battery_section ? ["n", "s", "jst"] : ["n", "s"];
bottom_h = 14;
thumb_keep_h = 6.4;
// The high walls come with the battery section. Without them, every wall
// stops at the top of the switch plate, except at the MCU cover.
high_walls = true;
// Without high walls and with the power switch's housing on the plate, the
// wall beside the switch stays up to the housing's top (power_wall_h).
power_walls = false;
magnetic = false;
magnet_h = 4.4;  // MAGNET_HOLE_H in case.js
// The magnets in the high walls. Without high walls they sit in the low walls
// instead, like the others.
magnet_high_top = high_walls ? bottom_h : thumb_keep_h;
wall_fillet = 3;  // WALL_FILLET in case.js
mcu_port_keep_h = 7.6;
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

module raw_bottom() import(str("../../", modeldir, "/bottom_left_raw.stl"), convexity = 12);

// The battery section as the case's mesh has it. Its outline there is rounded
// a little differently from battery_block.dxf, so a cut along the DXF leaves
// steps, stripes or a fin on its faces. Above the battery cover's ledge only
// the walls around it are left, so they give its outline exactly; 0.001 mm
// less, so the cut doesn't run along the mesh's own faces.
module battery_block_xy() {
    difference() {
        offset(delta = 0.1) o("battery_block");
        offset(delta = 0.001)
            projection(cut = true)
                translate([0, 0, 0.5 - bottom_h])
                    raw_bottom();
    }
}

// Grown 0.2 mm so no skin of wall is left on its faces, but not into the
// battery section or the MCU cover.
module thumb_low_xy() {
    difference() {
        offset(delta = 0.2) o("thumb_south_walls");
        battery_block_xy();
        o("mcu_cover_block");
    }
}

// Without high walls: every wall above the switch plate goes, except at the
// MCU cover, which keeps the same walls as with them.
module low_walls_xy() {
    difference() {
        offset(delta = 1) o("case_outer");
        offset(delta = 0.2) o("mcu_cover_block");
        if (power_walls) o("power_wall_keep");
    }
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
    wired_jst = !battery_section;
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

// The right PCB uses the same footprints at mirrored points without
// mirroring them, so hotswap sockets and the utility diodes keep their side.
// Their right-hand outlines are pre-flipped in X so the mirror of the whole
// right case puts them back.
module side_xy(name) {
    if (side == "right") mirror([1, 0, 0]) o(str(name, "_right"));
    else o(name);
}

module side_pockets() {
    translate([0, 0, 1]) linear_extrude(2) side_xy("socket_pockets");
    if (utility_buttons)
        translate([0, 0, 1.5]) linear_extrude(1.5) side_xy("diode_pockets_utility");
    if (fiveway) {
        translate([0, 0, 1]) linear_extrude(2) o("fiveway_pocket");
        translate([0, 0, 1.5]) linear_extrude(1.5) o("diode_pockets_fiveway");
    }
}

module part() {
    difference() {
        union() {
            difference() {
                raw_bottom();
                translate([0, 0, thumb_keep_h])
                    linear_extrude(bottom_h - thumb_keep_h + 0.05)
                        if (high_walls) thumb_low_xy();
                        else low_walls_xy();
                // Nothing stands above the MCU walls without the high walls.
                // A sliver at the cover's south edge was left otherwise.
                if (!high_walls) {
                    translate([0, 0, mcu_port_keep_h])
                        linear_extrude(bottom_h - mcu_port_keep_h + 0.05)
                            difference() {
                                offset(delta = 1) o("case_outer");
                                if (power_walls) o("power_wall_keep");
                            }
                    if (power_walls) {
                        translate([0, 0, power_wall_h])
                            linear_extrude(bottom_h - power_wall_h + 0.05)
                                offset(delta = 1) o("case_outer");
                        // Rounded steps down at both ends.
                        fillet_cut("power_wall_cut", "power_wall_keep", power_wall_h);
                    }
                }
                for (n = cover_names) mcu_cone(n);
                translate([0, 0, mcu_port_keep_h])
                    linear_extrude(bottom_h - mcu_port_keep_h + 0.05)
                        mcu_wall_xy();
                // The part of each port opening below the seam.
                port_slices(-1, mcu_port_keep_h + 0.05, trrs);
                if (power_switch) power_cutter();
                side_pockets();
            }
            if (magnetic) {
                magnet_boss("magnet_boss_high", magnet_high_top);
                magnet_boss("magnet_boss_low", thumb_keep_h);
            }
            if (tilt) tilt_wedge();
        }
        if (tilt)
            tilt_feet();
        if (magnetic) {
            if (!tilt)
                linear_extrude(1) o("feet");
            translate([0, 0, magnet_high_top - magnet_h])
                linear_extrude(magnet_h + 0.2)
                    o("magnet_hole_high");
            translate([0, 0, thumb_keep_h - magnet_h])
                linear_extrude(magnet_h + 0.2)
                    o("magnet_hole_low");
            translate([0, 0, magnet_high_top]) magnet_mouths("magnet_hole_high");
            translate([0, 0, thumb_keep_h]) magnet_mouths("magnet_hole_low");
        }
        wrist_mouths(-1);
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

if (side == "right") mirror([1, 0, 0]) placed() cropped() part();
else placed() cropped() part();
