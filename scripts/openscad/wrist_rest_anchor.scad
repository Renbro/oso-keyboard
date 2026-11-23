include <crop.scad>
include <magnet.scad>
modeldir = "models/cases/unsafe_combined";

// Hex honeycomb between the two rows of tubes. The case build passes the box.
// honey_pitch is the distance between cell centers. The opening across the
// flats is honey_pitch - honey_wall. Straight bars close the north and south.
honey_cx = 0;
honey_cy = 0;
honey_w = 0;
honey_h = 0;
honey_pitch = 6.5;
honey_wall = 1.5;
honey_z = 5.6;

module hex_holes() {
    opening = honey_pitch - honey_wall;
    xstep = honey_pitch * sqrt(3) / 2;
    nx = ceil(honey_w / xstep / 2) + 1;
    ny = ceil(honey_h / honey_pitch / 2) + 1;
    for (col = [-nx:nx])
        for (row = [-ny:ny])
            translate([
                col * xstep,
                row * honey_pitch + ((col % 2 + 2) % 2) * honey_pitch / 2,
                0
            ])
                // Cylinder radius reaches the vertices, so the flats are `opening` apart.
                cylinder(d = opening * 2 / sqrt(3), h = honey_z + 0.4, center = true, $fn = 6);
}

module wrist_brace() {
    if (honey_h > 0 && honey_w > 0)
        translate([honey_cx, honey_cy, honey_z / 2])
            union() {
                difference() {
                    cube([honey_w, honey_h, honey_z], center = true);
                    hex_holes();
                }
                for (end = [-1, 1])
                    translate([0, end * (honey_h / 2 - honey_wall / 2), 0])
                        cube([honey_w + honey_wall, honey_wall, honey_z], center = true);
            }
}

module part() {
    difference() {
        union() {
            import(str("../../", modeldir, "/wrist_rest_anchor_raw.stl"), convexity = 8);
            wrist_brace();
        }
        wrist_mouths(1);
    }
}

cropped() part();
