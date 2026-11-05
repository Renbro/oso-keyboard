/*
   JS5208 5-Way Joystick Cap
   The collar is a sleeve on the switch stem. Its top is 1 mm above the stem.
   The side and the top are smooth rounds. Each one is set by a diameter.
*/

// --- Side ---
side_diameter = 8.0; // Outer diameter of the round beside the collar

// --- Top ---
top_diameter = 8.0; // Diameter of the round above the collar

// --- Internal Attributes (Do not change for JS5208 switch) ---
base_diameter  = 8.0;  // Outer collar diameter
stem_width     = 3.42; // Width of the square stem cavity for tight FDM fit
stem_depth     = 4.0;  // Total depth of the shaft cavity
roof_thickness = 1.0;  // Solid plastic above the switch stem
lead_in_height = 0.4;  // Depth of the tapered entry chamfer
lead_in_flare  = 0.3;  // Extra opening width per side at the entrance
bump_radius    = 0.25; // Radius of the internal friction beads
bump_height    = 1.5;  // Height from opening to center of friction beads
fn_resolution  = 64;   // Curve facet resolution for rendering arcs

/* [Hidden] */
$fn = fn_resolution;

r_collar = base_diameter / 2;
z_top    = stem_depth + roof_thickness;
r_side   = max(side_diameter, base_diameter) / 2;
r_top    = max(top_diameter, 0) / 2;
r_bulge  = r_side - r_collar;

module knob_2d() {
    intersection() {
        union() {
            square([r_collar, z_top]);
            hull() {
                translate([r_collar, z_top])
                    circle(r = 0.01);
                if (r_top > 0.01)
                    translate([0, z_top])
                        circle(r = r_top);
                if (r_bulge > 0.01)
                    translate([r_collar, z_top])
                        circle(r = r_bulge);
            }
        }
        square([max(r_side, r_top) + 1, z_top + max(r_top, r_bulge) + 1]);
    }
}

module stem_hole() {
    difference() {
        union() {
            // Tapered lead-in entry
            translate([0, 0, -0.05])
            linear_extrude(
                height = lead_in_height + 0.05,
                scale = stem_width / (stem_width + lead_in_flare * 2)
            ) {
                square(stem_width + lead_in_flare * 2, center = true);
            }

            // Straight square grip shaft
            translate([0, 0, lead_in_height - 0.01])
            linear_extrude(height = stem_depth - lead_in_height + 0.1) {
                square(stem_width, center = true);
            }
        }

        // Inward snap bumps on opposite walls
        for (a = [0, 180]) {
            rotate([0, 0, a])
            translate([stem_width / 2, 0, bump_height])
            sphere(r = bump_radius, $fn=32);
        }
    }
}

// --- Final Render ---
difference() {
    rotate_extrude($fn=128)
        knob_2d();

    stem_hole();
}
