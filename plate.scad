$fn = 32;

deck_thickness = 1.2;  // Switch latching deck
wall_drop      = 6.2;  // Drops past sockets/pins to desk (+0.6mm gap)
total_height   = deck_thickness + wall_drop; // 7.4mm total height

wall_thickness = 2.0;  // 2mm perimeter wall

// 1. Top Switch Latching Deck (1.2mm)
linear_extrude(height = deck_thickness) {
    import("output/outlines/test_plate.dxf");
}

// 2. Seamless Outer Wall (from Z = 1.2 down to Z = -6.2)
translate([0, 0, -wall_drop]) {
    linear_extrude(height = total_height) {
        difference() {
            import("output/outlines/plate_smooth.dxf");
            offset(r = -wall_thickness) {
                import("output/outlines/plate_smooth.dxf");
            }
        }
    }
}