// Port openings for USB, TRRS and reset, shared by top.scad and bottom.scad.
//
// Heights are measured from the underside of the bottom case, so both halves
// cut from the same opening. Each half takes the part of it on
// its own side of the wall seam. The plan shape (width and how far the cut
// reaches in and out) comes from the <name>.dxf outline.
//
// Defaults match PORTS in scripts/js/case.js, which passes them in.
port_r = 1;              // corner rounding as seen from outside
port_in = 1;             // how far a cut reaches into the case
usb_center_z = 7.6;      // centre of the USB-C receptacle
usb_cut_h = 8;
trrs_center_z = 7.6;     // centre of the TRRS jack
trrs_cut_h = 8;
reset_center_z = 7.1;
reset_cut_h = 10;
// Reset opening, in the reset_switch point's frame: local +x is the left
// edge seen from outside, local +y points out through the wall.
reset_x = 192.208;
reset_y = -130.278;
reset_rot = 266;
reset_left = 6.35;
reset_right = 8.35;
reset_face_in = 2.42;
reset_face_out = 6.42;
reset_cone_stop = 0.5;     // straight part at the inside face
reset_taper_right = 4;
reset_taper_top = 3;
reset_taper_left = 2;
reset_taper_bottom = 1.5;

// Full opening, with every edge rounded by port_r.
module port_cutter(name, center, h) {
    minkowski() {
        translate([0, 0, center - h / 2 + port_r])
            linear_extrude(h - 2 * port_r)
                offset(delta = -port_r) o(name);
        sphere(r = port_r, $fn = 24);
    }
}

// Rounded rectangle across the reset axis at distance y, thickness t.
module reset_profile(y, t, right, left, z0, z1) {
    translate([0, y, 0]) rotate([-90, 0, 0])
        linear_extrude(t)
            offset(r = port_r) offset(delta = -port_r)
                // rotate([-90,0,0]) maps 2D y to -z.
                translate([-right, -z1]) square([right + left, z1 - z0]);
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
            reset_profile(reset_face_in + reset_cone_stop, 0.01, ri, li, zi0, zi1);
            reset_profile(reset_face_out, 0.01, reset_right, reset_left, z0, z1);
        }
        reset_profile(reset_face_in - port_in, port_in + reset_cone_stop + 0.01,
                      ri, li, zi0, zi1);
        reset_profile(reset_face_out, 2, reset_right, reset_left, z0, z1);
    }
}

// The slice of the opening between z0 and z1. It reaches port_in past the
// inner wall face, so no sliver of an angled wall is left, and stops there.
module port_slice(name, center, h, z0, z1) {
    difference() {
        intersection() {
            if (name == "reset_port_cut") reset_cutter();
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
