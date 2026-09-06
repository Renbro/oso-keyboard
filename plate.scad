$fn = 32;

deck_thickness = 1.2;  // Standard 1.2mm Choc switch snap-in deck
wall_drop      = 5.0;  // 5mm drop so switch pins don't touch desk
wall_thickness = 2.0;  // 2mm perimeter rim

// 1. Solid top plate with switch holes
linear_extrude(height = deck_thickness) {
    import("output/outlines/test_plate.dxf");
}

// 2. Drop-down perimeter walls
translate([0, 0, -wall_drop]) {
    linear_extrude(height = wall_drop) {
        difference() {
            import("output/outlines/plate_smooth.dxf");
            offset(r = -wall_thickness) {
                import("output/outlines/plate_smooth.dxf");
            }
        }
    }
}