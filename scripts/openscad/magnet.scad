// A small 45° cone at the mouth of each magnet hole, so the magnets go in
// more easily.
magnet_cone = 0.4;
magnet_r = 1.6;
// The wrist rest tubes: [x, y] of each axis in the plan, where the magnet
// goes in, and the height of the axis. The case build passes these.
wrist_holes = [];
wrist_tube_z = 2.8;

// Cones for the holes in a 2D outline, opening up at z = 0.
module magnet_mouths(name) {
    minkowski() {
        translate([0, 0, -0.01]) linear_extrude(0.01) o(name);
        translate([0, 0, -magnet_cone])
            cylinder(h = magnet_cone + 0.1, r1 = 0, r2 = magnet_cone + 0.1, $fn = 64);
    }
}

// Cones for the wrist rest tubes. dir is -1 when the magnet goes in from
// the south (the case) and 1 from the north (the anchor).
module wrist_mouths(dir) {
    for (p = wrist_holes)
        translate([p[0], p[1], wrist_tube_z])
            rotate([-dir * 90, 0, 0])
                translate([0, 0, -magnet_cone])
                    cylinder(
                        h = magnet_cone + 0.1,
                        r1 = magnet_r,
                        r2 = magnet_r + magnet_cone + 0.1,
                        $fn = 64
                    );
}
