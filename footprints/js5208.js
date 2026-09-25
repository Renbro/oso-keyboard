// E-Switch JS-5208 5-position SMT navigation switch.
//
// Land pattern from SnapEDA SW_JS5208 (top view), KiCad Y+ up:
//   12.4 mm square body, gull-wing pads 2.0×1.9 at x = ±7.5, y = −4 / 0 / 4
//   two Ø1.4 bosses (NPTH 1.6) on the 6×6 mm diagonal at (−3, 3) and (3, −3)
//   three plastic clips through the PCB (NPTH 3.2×1.45) — on the part and in
//   SnapEDA as Edge.Cuts rectangles; the catalog drawing omits the slots
//   pin 1 marker at pad 1 (bottom-left)
//
//   3        6
//   2        5
//   1        4
// Positions (COM is pin 1):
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
    const pin = (num, x, y, net) => `
    (pad "${num}" smd rect (at ${x} ${y} ${p.r}) (size 2 1.9) (layers "${p.side}.Cu" "${p.side}.Paste" "${p.side}.Mask") ${net})`
    const boss = (x, y) => `
    (pad "" np_thru_hole circle (at ${x} ${y} ${p.r}) (size 1.6 1.6) (drill 1.6) (layers "*.Cu" "*.Mask"))`
    const clip = (x, y) => `
    (pad "" np_thru_hole oval (at ${x} ${y} ${p.r}) (size 3.2 1.45) (drill oval 3.2 1.45) (layers "*.Cu" "*.Mask"))`
    return `
  (footprint "js5208"
    (layer "${p.side}.Cu")
    ${p.at}
    (property "Reference" "${p.ref}"
      (at -3.275 -7.435 ${p.r})
      (layer "${p.side}.SilkS")
      ${p.ref_hide}
      (effects (font (size 1 1) (thickness 0.15)))
    )
    (attr smd)
    (fp_rect (start -6.2 -6.2) (end 6.2 6.2) (layer "${p.side}.Fab") (stroke (width 0.127) (type solid)) (fill none))
    (fp_rect (start -8.75 -6.5) (end 8.75 6.5) (layer "${p.side}.CrtYd") (stroke (width 0.05) (type solid)) (fill none))
    (fp_circle (center -7.9 -5.725) (end -7.8 -5.725) (layer "${p.side}.SilkS") (stroke (width 0.2) (type solid)) (fill none))
    (fp_circle (center -7.9 -5.725) (end -7.8 -5.725) (layer "${p.side}.Fab") (stroke (width 0.2) (type solid)) (fill none))
    (fp_line (start -6.2 -5.27) (end -6.2 -6.2) (layer "${p.side}.SilkS") (stroke (width 0.127) (type solid)))
    (fp_line (start -6.2 -6.2) (end -1.92 -6.2) (layer "${p.side}.SilkS") (stroke (width 0.127) (type solid)))
    (fp_line (start 1.92 -6.2) (end 6.2 -6.2) (layer "${p.side}.SilkS") (stroke (width 0.127) (type solid)))
    (fp_line (start 6.2 -6.2) (end 6.2 -5.27) (layer "${p.side}.SilkS") (stroke (width 0.127) (type solid)))
    (fp_line (start -6.2 5.27) (end -6.2 6.2) (layer "${p.side}.SilkS") (stroke (width 0.127) (type solid)))
    (fp_line (start -6.2 6.2) (end -5.42 6.2) (layer "${p.side}.SilkS") (stroke (width 0.127) (type solid)))
    (fp_line (start 5.42 6.2) (end 6.2 6.2) (layer "${p.side}.SilkS") (stroke (width 0.127) (type solid)))
    (fp_line (start 6.2 6.2) (end 6.2 5.27) (layer "${p.side}.SilkS") (stroke (width 0.127) (type solid)))
    (fp_line (start -1.58 6.2) (end 1.58 6.2) (layer "${p.side}.SilkS") (stroke (width 0.127) (type solid)))
    ${boss(-3, 3)}
    ${boss(3, -3)}
    ${clip(0, -5.525)}
    ${clip(-3.5, 5.525)}
    ${clip(3.5, 5.525)}
    ${pin(1, -7.5, -4, p.COM)}
    ${pin(2, -7.5, 0, p.LEFT)}
    ${pin(3, -7.5, 4, p.CENTER)}
    ${pin(4, 7.5, -4, p.UP)}
    ${pin(5, 7.5, 0, p.RIGHT)}
    ${pin(6, 7.5, 4, p.DOWN)}
  )
    `
  }
}
