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
trrs_center_z = 8.1;     // centre of the TRRS jack
trrs_cut_h = 9;
reset_center_z = 7.6;
reset_cut_h = 9;

// Full opening, with every edge rounded by port_r.
module port_cutter(name, center, h) {
    minkowski() {
        translate([0, 0, center - h / 2 + port_r])
            linear_extrude(h - 2 * port_r)
                offset(delta = -port_r) o(name);
        sphere(r = port_r, $fn = 24);
    }
}

// The slice of the opening between z0 and z1. It reaches port_in past the
// inner wall face, so no sliver of an angled wall is left, and stops there.
module port_slice(name, center, h, z0, z1) {
    difference() {
        intersection() {
            port_cutter(name, center, h);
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
