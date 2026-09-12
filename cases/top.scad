$fn = 100;

difference() {
    union() {
        // 1. Switch plate (1.2 mm)
        linear_extrude(1.2)
            import("../output/outlines/pcb_smooth.dxf");

        // 2. MCU Roof block (9.0 mm)
        intersection() {
            linear_extrude(9.0) import("../output/outlines/pcb_smooth.dxf");
            linear_extrude(9.0) import("../output/outlines/mono_mcu_block.dxf");
        }

        // 3. Pillar solid down to Z=0
        linear_extrude(9.0)
            import("../output/outlines/mcu_pillar_outer.dxf");
    }

    // A. Switch snap-in holes
    translate([0, 0, -1])
        linear_extrude(15) import("../output/outlines/switch_holes.dxf");

    // B. Perimeter plate screw holes (drills 2.2mm bore through plate and pillar)
    translate([0, 0, -1])
        linear_extrude(15) import("../output/outlines/m2_plate_holes.dxf");

    // C. Hollow out cavity (which now avoids the pillar)
    translate([0, 0, -1])
        linear_extrude(8.4) import("../output/outlines/mono_mcu_cavity.dxf");
}