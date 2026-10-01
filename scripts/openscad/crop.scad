crop = false;
xmin = 0;
xmax = 0;
ymin = 0;
ymax = 0;
zmin = 0;
zmax = 0;

module cropped() {
    if (crop) {
        intersection() {
            children();
            translate([xmin, ymin, zmin])
                cube([xmax - xmin, ymax - ymin, zmax - zmin]);
        }
    } else children();
}
