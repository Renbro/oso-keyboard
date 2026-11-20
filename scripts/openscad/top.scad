$fn = 64;
include <crop.scad>
dxf = "../../output/outlines";
plate_h = 1.8;
cover_h = 7.2;
csk_h = 0.8;
side = "left";
modeldir = "models/cases/unsafe_combined";
battery_section = true;
power_switch = true;
trrs = true;
mcu_port_stub_h = 3;
mcu_port_top_h = plate_h + cover_h - mcu_port_stub_h;
usb_top_cut_h = 4.2;
trrs_top_cut_h = 2.6;
reset_top_cut_h = 1.1;
mcu_cut = true;
mcu_cut_depth = 2.5;
mcu_pocket = false;
plate_names = (!battery_section && !power_switch)
    ? ["nw", "s", "se", "sw", "jst"]
    : ["nw", "s", "se", "sw"];

module o(name) import(str(dxf, "/", name, ".dxf"));

module mcu_wall_xy() {
    intersection() {
        difference() {
            o("case_outer");
            o("case_inner");
        }
        o("mcu_cover_block");
    }
}

module cone(name) {
    hull() {
        translate([0, 0, plate_h - 0.02])
            linear_extrude(0.02) o(str("m2_plate_", name, "_csk"));
        translate([0, 0, plate_h - csk_h])
            linear_extrude(0.02) o(str("m2_plate_", name, "_hole"));
    }
}

module port_slot(name, h) {
    translate([0, 0, mcu_port_stub_h])
        linear_extrude(h + 0.05)
            o(name);
}

module part() {
    difference() {
        union() {
            import(str("../../", modeldir, "/top_left_raw.stl"), convexity = 16);
            translate([0, 0, mcu_port_stub_h])
                linear_extrude(mcu_port_top_h)
                    mcu_wall_xy();
        }
        for (n = plate_names) cone(n);
        port_slot("usb_port_cut", usb_top_cut_h);
        if (trrs) port_slot("trrs_port_cut", trrs_top_cut_h);
        port_slot("reset_port_cut", reset_top_cut_h);
        // The display module is not mirrored on the right half. Its outlines
        // are pre-flipped in X so the mirror below puts them back.
        // Window: down from the top face. Past the 2.5 mm ceiling this enters
        // the walls.
        if (mcu_cut)
            translate([0, 0, plate_h + cover_h - mcu_cut_depth])
                linear_extrude(mcu_cut_depth + 0.3)
                    o(side == "right" ? "mcu_cut_right" : "mcu_cut");
        // Pocket: from the bottom of the window down through the whole part,
        // walls included, so the module's header end and the north overhang
        // over the USB port have room.
        if (mcu_cut && mcu_pocket)
            translate([0, 0, -1])
                linear_extrude(plate_h + cover_h - mcu_cut_depth + 1.01)
                    o(side == "right" ? "mcu_pocket_right" : "mcu_pocket");
    }
}

if (side == "right") mirror([1, 0, 0]) cropped() part();
else cropped() part();
