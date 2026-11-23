$fn = 64;
include <crop.scad>
include <magnet.scad>
dxf = "../../output/outlines";
thumb_cut_h = 7.6;
magnet_h_closer = 4.2;
end_r = 1;

module o(name) import(str(dxf, "/", name, ".dxf"));

module half() {
    difference() {
        union() {
            linear_extrude(thumb_cut_h) o("thumb_south_walls");
            linear_extrude(thumb_cut_h) o("magnet_boss_low");
        }
        translate([0, 0, -0.1])
            linear_extrude(magnet_h_closer + 0.2)
                o("magnet_hole_low");
        mirror([0, 0, 1]) magnet_mouths("magnet_hole_low");
    }
}

module part() {
    union() {
        half();
        translate([0, 0, 2 * thumb_cut_h])
            mirror([0, 0, 1])
                half();
    }
}

function sub2(a, b) = [a[0] - b[0], a[1] - b[1]];
function add2(a, b) = [a[0] + b[0], a[1] + b[1]];
function mul2(v, s) = [v[0] * s, v[1] * s];
function dot2(a, b) = a[0] * b[0] + a[1] * b[1];
function nrm2(v) = sqrt(v[0] * v[0] + v[1] * v[1]);
function unit2(v) = mul2(v, 1 / nrm2(v));

function outward(a, b, inside) =
    let(
        e = sub2(b, a),
        p = [-e[1], e[0]],
        mid = mul2(add2(a, b), 0.5),
        pin = sub2(inside, mid)
    )
    unit2(dot2(p, pin) > 0 ? mul2(p, -1) : p);

// 4 mm end caps of thumb_south_walls (east MCU south, west battery).
end_segs = [
    [[127.4262522, 25.4962234], [123.4359960, 25.7752493]],
    [[-31.5332299, 52.6477483], [-27.6881831, 53.7502977]]
];
end_inside = [70, -12];

module fillet_prism(len, r, top) {
    z0 = top ? -r : 0;
    cz = top ? -r : r;
    difference() {
        translate([-0.05, -r, z0]) cube([len + 0.1, r + 0.05, r + 0.05]);
        translate([-0.1, -r, cz]) rotate([0, 90, 0]) cylinder(r = r, h = len + 0.2);
    }
}

module end_fillet_cuts(r) {
    h = 2 * thumb_cut_h;
    for (seg = end_segs) {
        a = seg[0];
        b = seg[1];
        e = unit2(sub2(b, a));
        n = outward(a, b, end_inside);
        len = nrm2(sub2(b, a));
        m = [
            [e[0], n[0], 0, a[0]],
            [e[1], n[1], 0, a[1]],
            [0,    0,    1, 0   ],
            [0,    0,    0, 1   ]
        ];
        multmatrix(m) translate([0, 0, h]) fillet_prism(len, r, true);
        multmatrix(m) fillet_prism(len, r, false);
    }
}

cropped() difference() {
    part();
    end_fillet_cuts(end_r);
}
