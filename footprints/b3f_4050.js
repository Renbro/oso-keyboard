// Omron B3F-4050 (and B3F-4055) 12×12 mm projected-plunger tactile, THT, no ground pin.
//
// One 3.8 mm square projected plunger in the center.
// Datasheet PCB pattern (top view):
//   terminals 1.2 mm dia at ±6.25, ±2.5
//   bosses 1.8 mm dia at 0, ±4.5
//
// Pin 1 bottom-right, internally 1–3 and 2–4:
//   4        3
//   2        1

module.exports = {
  params: {
    designator: 'SW',
    side: 'F',
    from: { type: 'net', value: undefined },
    to: { type: 'net', value: undefined },
  },
  body: p => {
    const pad = (num, x, y, net) => `
    (pad "${num}" thru_hole circle (at ${x} ${y} ${p.r}) (size 1.8 1.8) (drill 1.2) (layers "*.Cu" "*.Mask") ${net})`
    const boss = (x, y) => `
    (pad "" np_thru_hole circle (at ${x} ${y} ${p.r}) (size 1.8 1.8) (drill 1.8) (layers "*.Cu" "*.Mask"))`
    const stem = `
    (pad "" np_thru_hole circle (at 0 0 ${p.r}) (size 5 5) (drill 5) (layers "*.Cu" "*.Mask"))`
    return `
  (footprint "b3f_4050"
    (layer "${p.side}.Cu")
    ${p.at}
    (property "Reference" "${p.ref}"
      (at 0 -8 ${p.r})
      (layer "${p.side}.SilkS")
      ${p.ref_hide}
      (effects (font (size 0.8 0.8) (thickness 0.15)))
    )
    (attr through_hole)
    (fp_rect (start -6 -6) (end 6 6) (layer "${p.side}.SilkS") (stroke (width 0.15) (type solid)) (fill none))
    (fp_rect (start -6 -6) (end 6 6) (layer "${p.side}.Fab") (stroke (width 0.1) (type solid)) (fill none))
    (fp_rect (start -1.9 -1.9) (end 1.9 1.9) (layer "${p.side}.Fab") (stroke (width 0.1) (type solid)) (fill none))
    ${stem}
    ${boss(0, -4.5)}
    ${boss(0, 4.5)}
    ${pad(1, 6.25, 2.5, p.to.str)}
    ${pad(2, -6.25, 2.5, p.from.str)}
    ${pad(3, 6.25, -2.5, p.to.str)}
    ${pad(4, -6.25, -2.5, p.from.str)}
  )
    `
  }
}
