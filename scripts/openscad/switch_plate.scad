// The FR-4 switch plate as a printable part.
$fn = 64;
dxf = "../../output/outlines";
name = "wireless";
plate_h = 1.2;

module o(name) import(str(dxf, "/", name, ".dxf"));

linear_extrude(plate_h) difference() {
    o(str("fr4_plate_", name));
    o("fr4_screw_holes");
}
