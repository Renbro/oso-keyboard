/* 
   JS5208 5-Way Switch Knob
   Solid conical profile with ergonomic stepped bowl, rounded outer rim, and protruding floor rings
*/

// --- Customizable Parameters ---
outer_bowl_diameter     = 18.0; // Overall outer diameter of the top disc
inner_bowl_diameter     = 12.0;  // Diameter of the central flat region before stairs begin
bowl_depth              = 4.0;  // Total depth of the concave dish
rim_radius              = 0.6;  // Radius of the smooth rounded lip following the bowl rim
extra_base_height       = 0.0;  // Additional solid height above the mandatory 1mm stem roof

// Inner Slope Texture
inner_slope_step_angle  = 90;   // Angle of step risers in degrees (0 = smooth slope, 90 = vertical stairs)
inner_slope_step_count  = 8;    // Number of concentric stair tiers on the inner finger surface

// Flat Floor Ring Texture
floor_ring_count        = 7;    // Number of protruding concentric rings on the bowl floor
floor_ring_start_radius = 1.0;  // Distance from center before the first ring starts
floor_ring_width        = 0.4;  // Base thickness of the protruding ring line
floor_ring_height       = 0.5;  // How high the ring sticks up from the floor
floor_ring_spacing      = 0.4;  // Flat space distance between the end of one ring and start of the next
floor_ring_angle        = 90;    // Profile angle (0 = fully round half-circle, 90 = sharp square block)

// --- Internal Attributes (Do not change for JS5208 switch) ---
base_diameter  = 8.0;  // Outer collar diameter at the bottom opening
stem_width     = 3.42; // Width of the square stem cavity for tight FDM fit
stem_depth     = 4.0;  // Total depth of the shaft cavity
lead_in_height = 0.4;  // Depth of the tapered entry chamfer
lead_in_flare  = 0.3;  // Extra opening width per side at the entrance
bump_radius    = 0.25; // Radius of the internal friction beads
bump_height    = 1.5;  // Height from opening to center of friction beads
fn_resolution  = 64;   // Curve facet resolution for rendering arcs

/* [Hidden] */
$fn = fn_resolution;

// Dynamic Z-height calculations
z_floor = stem_depth + 1.0 + extra_base_height;
z_top   = z_floor + bowl_depth;

// Rim bead geometry
r_outer           = outer_bowl_diameter / 2;
inner_dish_radius = inner_bowl_diameter / 2;
center_r          = r_outer - rim_radius;
center_z          = z_top - rim_radius;

// The stairs terminate at the bottom-inner tangent of the bead
r_start     = center_r - rim_radius * 0.707;
z_stair_top = center_z + rim_radius * 0.707;

function flatten(l) = [ for (a = l) for (b = a) b ];

// Profile points along the rim bead arc
function rim_bead_points(steps = 16) = [
    for (i = [0 : steps])
        let (a = 45 + (135 * i / steps))
        [center_r + rim_radius * cos(a), center_z + rim_radius * sin(a)]
];

module stair_cutter_2d() {
    bead_pts = rim_bead_points();
    
    if (inner_slope_step_angle <= 0 || inner_slope_step_count <= 0 || bowl_depth <= 0) {
        // Continuous smooth bowl slope into the bead
        polygon(concat(
            [[0, z_top + 2], [r_outer + 1, z_top + 2], [r_outer + 1, center_z]],
            bead_pts,
            [[inner_dish_radius, z_floor], [0, z_floor]]
        ));
    } else {
        n = inner_slope_step_count;
        dr = (r_start - inner_dish_radius) / n;
        dz = (z_stair_top - z_floor) / n;
        ang = min(max(inner_slope_step_angle, 15), 90);
        dx = (ang >= 89.9) ? 0 : (dz / tan(ang));
        
        stair_pts = flatten([
            for (i = [n - 1 : -1 : 0]) [
                [inner_dish_radius + (i + 1) * dr, z_floor + (i + 1) * dz],
                [max(inner_dish_radius + i * dr, inner_dish_radius + (i + 1) * dr - dx), z_floor + i * dz],
                [inner_dish_radius + i * dr, z_floor + i * dz]
            ]
        ]);
        
        polygon(concat(
            [[0, z_top + 2], [r_outer + 1, z_top + 2], [r_outer + 1, center_z]],
            bead_pts,
            stair_pts,
            [[0, z_floor]]
        ));
    }
}

module floor_ring_profile_2d() {
    w = floor_ring_width;
    h = floor_ring_height;
    ang = min(max(floor_ring_angle, 0), 90);
    
    if (ang <= 0) {
        // Fully rounded (semi-ellipse)
        polygon(concat(
            [[0, 0]],
            [for (i = [0 : 16]) 
                let (a = 180 - 180 * i / 16)
                [w/2 + (w/2) * cos(a), h * sin(a)]
            ],
            [[w, 0]]
        ));
    } else if (ang >= 89.9) {
        // Sharp square block
        polygon([
            [0, 0], 
            [0, h], 
            [w, h], 
            [w, 0]
        ]);
    } else {
        // Chamfered / Trapezoid block
        dx = min(w / 2, h / tan(ang));
        polygon([
            [0, 0],
            [dx, h],
            [w - dx, h],
            [w, 0]
        ]);
    }
}

module knob_2d() {
    union() {
        difference() {
            // Outer blank: Straight cone from collar up to outer rim edge
            polygon([
                [0, 0],
                [base_diameter / 2, 0],
                [r_outer, center_z],
                [r_outer, z_top + 0.1],
                [0, z_top + 0.1]
            ]);
            
            // Remove the stepped cavity and rounded rim profile
            stair_cutter_2d();
        }
        
        // Add protruding floor texture rings
        if (floor_ring_count > 0 && floor_ring_width > 0 && floor_ring_height > 0) {
            for (i = [0 : floor_ring_count - 1]) {
                r_pos = floor_ring_start_radius + i * (floor_ring_width + floor_ring_spacing);
                
                // Only generate the ring if its starting point fits within the flat bowl section
                if (r_pos < inner_dish_radius + 0.1) {
                    // Bury it slightly by 0.01mm to ensure manifold union with the floor
                    translate([r_pos, z_floor - 0.01])
                    floor_ring_profile_2d();
                }
            }
        }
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
    rotate_extrude($fn=128) {
        knob_2d();
    }
    
    stem_hole();
}