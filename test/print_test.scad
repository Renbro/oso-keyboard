$fn = 32;
part = "bottom";

xmin = -34;
xmax = 42;
ymin = 58;
ymax = 110;
zmin = -8;
zmax = 16;

module clip() {
    translate([xmin, ymin, zmin])
        cube([xmax - xmin, ymax - ymin, zmax - zmin]);
}

module cropped(path) {
    intersection() {
        import(path, convexity = 16);
        clip();
    }
}

if (part == "top")
    cropped("../models/unsafe_combined/top_left.stl");
else if (part == "cover")
    cropped("../models/battery_cover/cover_left.stl");
else
    cropped("../models/unsafe_combined/bottom_left.stl");
