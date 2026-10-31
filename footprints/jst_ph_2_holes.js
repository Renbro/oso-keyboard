// JST PH 2.0 through-holes only. Pad geometry matches
// ceoloide/battery_connector_jst_ph_2 front pads.

module.exports = {
  params: {
    designator: 'JST',
    side: 'F',
    BAT_P: { type: 'net', value: 'BAT_P' },
    BAT_N: { type: 'net', value: 'GND' },
  },
  body: p => `
    (footprint "jst_ph_2_holes"
        (layer "${p.side}.Cu")
        ${p.at}
        (property "Reference" "${p.ref}"
            (at 0 2.4 ${p.r})
            (layer "${p.side}.SilkS")
            ${p.ref_hide}
            (effects (font (size 1 1) (thickness 0.15)))
        )
        (pad "1" thru_hole roundrect (at -1 0 ${p.r}) (size 1.2 1.75) (drill 0.75) (layers "*.Cu" "*.Mask") (roundrect_rratio 0.20) ${p.BAT_N.str})
        (pad "2" thru_hole oval (at 1 0 ${p.r}) (size 1.2 1.75) (drill 0.75) (layers "*.Cu" "*.Mask") ${p.BAT_P.str})
        (fp_text user "-" (at -1 1.7 ${p.r}) (layer "F.SilkS")
            (effects (font (size 1 1) (thickness 0.15)))
        )
        (fp_text user "+" (at 1 1.7 ${p.r}) (layer "F.SilkS")
            (effects (font (size 1 1) (thickness 0.15)))
        )
        (fp_text user "-" (at -1 1.7 ${p.r}) (layer "B.SilkS")
            (effects (font (size 1 1) (thickness 0.15)) (justify mirror))
        )
        (fp_text user "+" (at 1 1.7 ${p.r}) (layer "B.SilkS")
            (effects (font (size 1 1) (thickness 0.15)) (justify mirror))
        )
    )
  `
}
