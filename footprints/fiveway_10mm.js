// 6-pin 10x10mm 5-way navigation switch (THT).
//
// Top view, pin 1 top-left:
//   1        4
//   2        5
//   3        6
//
// F1 up, F2 left, F3 down, F4 right, F5 center.
// Pin 1 = COM, 2 = left, 3 = down, 4 = up, 5 = right, 6 = center.
//
// Land pattern from the datasheet:
//   column spacing 10.20mm
//   top-to-middle 2.80mm, middle-to-bottom 3.70mm

module.exports = {
  params: {
    designator: 'SW',
    side: 'F',
    COM: { type: 'net', value: 'FIVEWAY_COM' },
    UP: { type: 'net', value: 'COL1' },
    DOWN: { type: 'net', value: 'COL2' },
    LEFT: { type: 'net', value: 'COL3' },
    RIGHT: { type: 'net', value: 'COL4' },
    CENTER: { type: 'net', value: 'COL0' },
  },
  body: p => {
    const pad = (num, x, y, net) => `
    (pad "${num}" thru_hole circle (at ${x} ${y} ${p.r}) (size 1.6 1.6) (drill 0.8) (layers "*.Cu" "*.Mask") ${net})`
    return `
  (footprint "fiveway_10mm"
    (layer "${p.side}.Cu")
    ${p.at}
    (property "Reference" "${p.ref}"
      (at 0 -7.2 ${p.r})
      (layer "${p.side}.SilkS")
      ${p.ref_hide}
      (effects (font (size 0.8 0.8) (thickness 0.15)))
    )
    (attr through_hole)
    (fp_rect (start -5.1 -5.175) (end 5.1 5.175) (layer "${p.side}.SilkS") (stroke (width 0.15) (type solid)) (fill none))
    (fp_rect (start -5.1 -5.175) (end 5.1 5.175) (layer "${p.side}.Fab") (stroke (width 0.1) (type solid)) (fill none))
    (fp_poly (pts (xy -6.2 -3.9) (xy -5.4 -3.9) (xy -5.8 -3.2)) (layer "${p.side}.SilkS") (stroke (width 0.12) (type solid)) (fill solid))
    ${pad(1, -5.1, -3.25, p.COM)}
    ${pad(2, -5.1, -0.45, p.LEFT)}
    ${pad(3, -5.1, 3.25, p.DOWN)}
    ${pad(4, 5.1, -3.25, p.UP)}
    ${pad(5, 5.1, -0.45, p.RIGHT)}
    ${pad(6, 5.1, 3.25, p.CENTER)}
  )
    `
  }
}
