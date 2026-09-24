// E-Switch JS-5208 5-position SMT navigation switch.
//
// Datasheet P200020 / catalog land pattern (top view):
//   12.4 mm square body, gull-wing terminals, four Ø1.4 mm bosses.
//   Pads 3.2 × 2.0 mm, 17.0 mm overall width → centers at x = ±6.9 mm.
//   Terminal pitch 3.0 mm.
//
// Pin 1 top-left (COM). Positions:
//   A up    1–4
//   B left  1–2
//   C down  1–6
//   D right 1–5
//   E push  1–3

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
    (pad "${num}" smd roundrect (at ${x} ${y} ${p.r}) (size 3.2 2) (layers "${p.side}.Cu" "${p.side}.Paste" "${p.side}.Mask") (roundrect_rratio 0.15) ${net})`
    const boss = (x, y) => `
    (pad "" np_thru_hole circle (at ${x} ${y} ${p.r}) (size 1.6 1.6) (drill 1.6) (layers "*.Cu" "*.Mask"))`
    return `
  (footprint "js5208"
    (layer "${p.side}.Cu")
    ${p.at}
    (property "Reference" "${p.ref}"
      (at 0 -8.4 ${p.r})
      (layer "${p.side}.SilkS")
      ${p.ref_hide}
      (effects (font (size 0.8 0.8) (thickness 0.15)))
    )
    (attr smd)
    (fp_rect (start -6.2 -6.2) (end 6.2 6.2) (layer "${p.side}.SilkS") (stroke (width 0.15) (type solid)) (fill none))
    (fp_rect (start -6.2 -6.2) (end 6.2 6.2) (layer "${p.side}.Fab") (stroke (width 0.1) (type solid)) (fill none))
    (fp_rect (start -8.7 -7.2) (end 8.7 7.2) (layer "${p.side}.CrtYd") (stroke (width 0.05) (type solid)) (fill none))
    (fp_poly (pts (xy -6.2 4.4) (xy -5.2 5.4) (xy -6.2 5.4)) (layer "${p.side}.SilkS") (stroke (width 0.12) (type solid)) (fill solid))
    ${boss(-3, 3)}
    ${boss(3, 3)}
    ${boss(-3, -3)}
    ${boss(3, -3)}
    ${pad(1, -6.9, 3, p.COM)}
    ${pad(2, -6.9, 0, p.LEFT)}
    ${pad(3, -6.9, -3, p.CENTER)}
    ${pad(4, 6.9, 3, p.UP)}
    ${pad(5, 6.9, 0, p.RIGHT)}
    ${pad(6, 6.9, -3, p.DOWN)}
  )
    `
  }
}
