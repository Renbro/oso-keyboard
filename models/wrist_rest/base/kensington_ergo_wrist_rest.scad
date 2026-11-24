// Tray for the Kensington ErgoSoft wrist rest.
// A floor like the bottom case, with a low wall around the rest's base.
// Rubber feet go in pockets under the four corners, two in the middle and
// one at the middle of each long edge.
// The anchor to the keyboard is joined in the slicer.
//
// x runs along the length, y across the width. Each corner is a circular
// arc. The two on one long side (+y) are much larger than the two on the
// other (-y), so each short end is almost all curve. Both ends are the
// same. The radii come from a traced overhead photo, adjusted after four
// test prints.
$fn = 128;

rest_l = 156.5;           // length at the base (Kensington lists 152.46)
rest_w = 74;              // width at the base
r_round = 37;             // the two corners on the +y side
r_tight = 21.5;           // the two corners on the -y side
clearance = 0.5;          // gap between the rest and the wall, per side

floor_h = 3;              // same as bottom_floor in config.yaml
wall_h = 2.5;             // above the floor
wall_t = 2;

// Same pockets as the bottom case: 9 mm across, 1 mm deep, for 8 mm feet.
foot_r = 4.5;
foot_depth = 1;
foot_margin = 2;          // from the pocket to the outer edge
middle_gap = 5;           // between the two middle pockets

function corner_r(sy) = sy > 0 ? r_round : r_tight;

// The rest's base outline, grown by d. Each corner is a quarter circle only:
// the round ones are wider than the rest, so full circles would poke out
// past the other long edge.
module outline(d) {
    offset(r = d) hull()
        for (sx = [-1, 1], sy = [-1, 1]) {
            r = corner_r(sy);
            translate([sx * (rest_l / 2 - r), sy * (rest_w / 2 - r)])
                intersection() {
                    circle(r = r);
                    scale([sx, sy]) square(r);
                }
        }
}

// A corner pocket sits as close to the corner as the rounding allows.
function corner_inset(r) =
    let(d = foot_margin + foot_r) max(d, r - (r - d) / sqrt(2));

module foot_pockets() {
    edge = clearance + wall_t;
    for (sx = [-1, 1], sy = [-1, 1]) {
        k = corner_inset(corner_r(sy) + edge);
        translate([sx * (rest_l / 2 + edge - k), sy * (rest_w / 2 + edge - k)])
            circle(r = foot_r);
    }
    // Two side by side in the middle, and one at the middle of each long edge.
    for (sx = [-1, 1])
        translate([sx * (foot_r + middle_gap / 2), 0])
            circle(r = foot_r);
    for (sy = [-1, 1])
        translate([0, sy * (rest_w / 2 + edge - foot_margin - foot_r)])
            circle(r = foot_r);
}

difference() {
    union() {
        linear_extrude(floor_h) outline(clearance + wall_t);
        translate([0, 0, floor_h - 0.01])
            linear_extrude(wall_h + 0.01)
                difference() {
                    outline(clearance + wall_t);
                    outline(clearance);
                }
    }
    translate([0, 0, -0.01]) linear_extrude(foot_depth + 0.01) foot_pockets();
}
