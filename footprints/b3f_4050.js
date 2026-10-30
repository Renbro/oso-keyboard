// Omron B3F-4050 (and B3F-4055) 12×12 mm projected-plunger tactile, THT, no ground pin.
//
// Land pattern from SnapEDA SW_B3F-4050 (top view):
//   terminals drill 1.25 at ±6.25, ±2.5
//   bosses NPTH 1.85 at 0, ±4.5
//   pin 1 rectangular, bottom-left
//
//   3 (from) 4 (from)   right pair at the +90° left-half placement, diode side
//   1 (to)   2 (to)     left pair at the +90° left-half placement, column
// The switch joins pads 1–2 together and pads 3–4 together.
// The right half is a mirror of this placement: column on the right pair,
// diode on the left pair. Do not copy the left-half sides across.

module.exports = {
  params: {
    designator: 'SW',
    side: 'F',
    from: { type: 'net', value: undefined },
    to: { type: 'net', value: undefined },
  },
  body: p => {
    const pin = (num, x, y, shape, net) => `
    (pad "${num}" thru_hole ${shape} (at ${x} ${y} ${p.r}) (size 1.875 1.875) (drill 1.25) (layers "*.Cu" "*.Mask") ${net})`
    const boss = (x, y) => `
    (pad "" np_thru_hole circle (at ${x} ${y} ${p.r}) (size 1.85 1.85) (drill 1.85) (layers "*.Cu" "*.Mask"))`
    return `
  (footprint "b3f_4050"
    (layer "${p.side}.Cu")
    ${p.at}
    (property "Reference" "${p.ref}"
      (at -3.325 -7.135 ${p.r})
      (layer "${p.side}.SilkS")
      ${p.ref_hide}
      (effects (font (size 1 1) (thickness 0.15)))
    )
    (attr through_hole)
    (fp_rect (start -6 -6) (end 6 6) (layer "${p.side}.Fab") (stroke (width 0.127) (type solid)) (fill none))
    (fp_line (start -6 -4) (end -6 -6) (layer "${p.side}.SilkS") (stroke (width 0.127) (type solid)))
    (fp_line (start -6 -6) (end 6 -6) (layer "${p.side}.SilkS") (stroke (width 0.127) (type solid)))
    (fp_line (start 6 -6) (end 6 -4) (layer "${p.side}.SilkS") (stroke (width 0.127) (type solid)))
    (fp_line (start -6 4) (end -6 6) (layer "${p.side}.SilkS") (stroke (width 0.127) (type solid)))
    (fp_line (start -6 6) (end 6 6) (layer "${p.side}.SilkS") (stroke (width 0.127) (type solid)))
    (fp_line (start 6 6) (end 6 4) (layer "${p.side}.SilkS") (stroke (width 0.127) (type solid)))
    (fp_circle (center -7.8 -2.6) (end -7.7 -2.6) (layer "${p.side}.SilkS") (stroke (width 0.2) (type solid)) (fill none))
    (fp_circle (center -7.8 -2.6) (end -7.7 -2.6) (layer "${p.side}.Fab") (stroke (width 0.2) (type solid)) (fill none))
    (fp_rect (start -7.45 -6.25) (end 7.45 6.25) (layer "${p.side}.CrtYd") (stroke (width 0.05) (type solid)) (fill none))
    ${boss(0, -4.5)}
    ${boss(0, 4.5)}
    ${pin(1, -6.25, -2.5, 'rect', p.to.str)}
    ${pin(2, 6.25, -2.5, 'circle', p.to.str)}
    ${pin(3, -6.25, 2.5, 'circle', p.from.str)}
    ${pin(4, 6.25, 2.5, 'circle', p.from.str)}
  )
    `
  }
}
