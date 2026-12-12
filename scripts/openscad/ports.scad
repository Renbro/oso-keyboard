// Port openings for USB, TRRS, reset and the power switch, shared by top.scad and bottom.scad.
//
// Heights are measured from the underside of the bottom case, so both halves
// cut from the same opening. Each half takes the part of it on
// its own side of the wall seam. The plan shape (width and how far the cut
// reaches in and out) comes from the <name>.dxf outline.
//
// Defaults match PORTS and TRRS_OPENING (an 8 mm trrs_diameter) in
// scripts/js/case.js, which passes them in.
port_r = 2;              // corner rounding as seen from outside
port_in = 1;             // how far a cut reaches into the case
usb_center_z = 7.6;      // centre of the USB-C receptacle
usb_cut_h = 8;
trrs_center_z = 7.35;    // centre of the TRRS opening
trrs_cut_h = 7.5;
reset_center_z = 7.1;
reset_cut_h = 10;
// Reset opening, in the reset_switch point's frame: local +x is the left
// edge seen from outside, local +y points out through the wall.
reset_x = 192.208;
reset_y = -130.278;
reset_rot = 266;
reset_left = 6.35;
reset_right = 8.35;
reset_face_in = 2.82;
reset_face_out = 6.42;
reset_cone_stop = 0.5;     // straight part at the inside face
reset_taper_right = 4;
reset_taper_top = 4.5;
reset_taper_left = 2;
reset_taper_bottom = 1.5;
// Power switch opening, in the power_switch point's frame turned so local
// +y points out through the wall. Its half width and heights on the inside
// face; the outside is wider by power_taper_side on each side and spans
// power_out_z0 to power_out_z1.
power_x = 90.971;
power_y = -79.717;
power_rot = 0;
power_half_w = 5.4;
power_z0 = 1.7;
power_z1 = 8.8;
power_out_z0 = 0.6;
power_out_z1 = 10.7;
power_face_in = 2.55;
power_face_out = 6.15;
power_taper_side = 4.5;
// Housing over the power switch on the plate, without a battery section. In
// the same frame; heights from the underside of the bottom case.
power_cavity_half_w = 4.65;
power_cavity_back = 2.985;
power_cavity_top = 6.5;
power_housing_back = 4.485;
// From the switch's middle to its back, the housing's left (+x) side comes
// in by this much.
power_housing_slant = 2;
power_wall_h = 11.7;
// How far the housing and the wall beside it reach past the outside of the
// opening, over it and at its sides (power_hood_profile).
power_hood_wall = 1;
// TRRS opening, in the trrs point's frame (same axes as the reset one).
trrs_x = 191.009;
trrs_y = -106.136;
trrs_rot = -4;
trrs_left = 4;
trrs_right = 4;
trrs_face_in = 0.9;
trrs_face_out = 4.5;
trrs_hug = 1;            // depth of the round part at the inside face
trrs_hole_r = 2.8;
trrs_hole_z = 7.1;

// Full opening, with every edge rounded by port_r.
module port_cutter(name, center, h) {
    minkowski() {
        translate([0, 0, center - h / 2 + port_r])
            linear_extrude(h - 2 * port_r)
                offset(delta = -port_r) o(name);
        sphere(r = port_r, $fn = 24);
    }
}

// Rounded rectangle across a port axis at distance y, thickness t. The
// rounding shrinks if the opening is too small for port_r. With
// round_top = false only the bottom corners are rounded.
module reset_profile(y, t, right, left, z0, z1, round_top = true) {
    r = min(port_r, (right + left) / 2 - 0.05, (z1 - z0) / 2 - 0.05);
    translate([0, y, 0]) rotate([-90, 0, 0])
        linear_extrude(t)
            // rotate([-90,0,0]) maps 2D y to -z.
            union() {
                offset(r = r) offset(delta = -r)
                    translate([-right, -z1]) square([right + left, z1 - z0]);
                if (!round_top)
                    translate([-right, -z1]) square([right + left, (z1 - z0) / 2]);
            }
}

// Full opening on the outside face, narrowing until reset_cone_stop before
// the inside face, then straight through it and port_in past it.
module reset_cutter() {
    z0 = reset_center_z - reset_cut_h / 2;
    z1 = reset_center_z + reset_cut_h / 2;
    ri = reset_right - reset_taper_right;
    li = reset_left - reset_taper_left;
    zi0 = z0 + reset_taper_bottom;
    zi1 = z1 - reset_taper_top;
    translate([reset_x, reset_y, 0]) rotate([0, 0, reset_rot]) {
        hull() {
            reset_profile(reset_face_in + reset_cone_stop, 0.01, ri, li, zi0, zi1, false);
            reset_profile(reset_face_out, 0.01, reset_right, reset_left, z0, z1);
        }
        // Square top corners: the inner top edge sits on the wall seam, and
        // rounding there left a thin point on the bottom half.
        reset_profile(reset_face_in - port_in, port_in + reset_cone_stop + 0.01,
                      ri, li, zi0, zi1, false);
        reset_profile(reset_face_out, 2, reset_right, reset_left, z0, z1);
    }
}

// Like the reset opening, but all in the bottom case: full size on the
// outside face, narrowing to the inside size reset_cone_stop before the inside
// face, then straight through it.
module power_cutter() {
    right = power_half_w + power_taper_side;
    left = right;
    translate([power_x, power_y, 0]) rotate([0, 0, power_rot]) {
        hull() {
            reset_profile(power_face_in + reset_cone_stop, 0.01,
                          power_half_w, power_half_w, power_z0, power_z1);
            reset_profile(power_face_out, 0.01, right, left, power_out_z0, power_out_z1);
        }
        reset_profile(power_face_in - port_in, port_in + reset_cone_stop + 0.01,
                      power_half_w, power_half_w, power_z0, power_z1);
        reset_profile(power_face_out, 2, right, left, power_out_z0, power_out_z1);
    }
}

// Without a battery section, the housing over the power switch on the plate
// and the wall beside it in the bottom, seen from outside: the opening's
// outside grown by power_hood_wall, so its top is power_hood_wall over the
// opening and its corners round with port_r + power_hood_wall around the
// opening's, then the sides go straight down. x across, y up, in the opening's
// frame; grow adds clearance all round, and inset brings both sides in.
module power_hood_profile(grow = 0, inset = 0) {
    w = power_hood_wall + grow;
    side = power_half_w + power_taper_side + w - inset;
    top = power_out_z1 + w;
    r = port_r + w;
    hull() {
        for (x = [-side + r, side - r]) translate([x, top - r]) circle(r = r);
        translate([-side, -1]) square([2 * side, 1]);
    }
}

// That shape from y0 to y1 out from the power switch point, along the lever.
module power_hood(y0, y1, grow = 0, inset = 0) {
    translate([power_x, power_y, 0]) rotate([0, 0, power_rot])
        translate([0, y1, 0]) rotate([90, 0, 0])
            linear_extrude(y1 - y0) power_hood_profile(grow, inset);
}

// Full opening from the outside face in to trrs_hug short of the inside
// face. The rest is a round hole around the jack's nose.
module trrs_cutter() {
    z0 = trrs_center_z - trrs_cut_h / 2;
    z1 = trrs_center_z + trrs_cut_h / 2;
    y_hug = trrs_face_in + trrs_hug;
    translate([trrs_x, trrs_y, 0]) rotate([0, 0, trrs_rot]) {
        reset_profile(y_hug, trrs_face_out + 2 - y_hug, trrs_right, trrs_left, z0, z1);
        translate([0, trrs_face_in - port_in, trrs_hole_z]) rotate([-90, 0, 0])
            cylinder(r = trrs_hole_r, h = port_in + trrs_hug + 0.01, $fn = 64);
    }
}

// The slice of the opening between z0 and z1. It reaches port_in past the
// inner wall face, so no sliver of an angled wall is left, and stops there.
module port_slice(name, center, h, z0, z1) {
    difference() {
        intersection() {
            if (name == "reset_port_cut") reset_cutter();
            else if (name == "trrs_port_cut") trrs_cutter();
            else port_cutter(name, center, h);
            translate([-1000, -1000, z0]) cube([2000, 2000, z1 - z0]);
        }
        translate([0, 0, z0 - 1]) linear_extrude(z1 - z0 + 2)
            offset(delta = -port_in) o("case_inner");
    }
}

module port_slices(z0, z1, trrs) {
    port_slice("usb_port_cut", usb_center_z, usb_cut_h, z0, z1);
    if (trrs) port_slice("trrs_port_cut", trrs_center_z, trrs_cut_h, z0, z1);
    port_slice("reset_port_cut", reset_center_z, reset_cut_h, z0, z1);
}
