// Extra 2.54 mm THT pin beside the display header.

module.exports = {
  params: {
    designator: 'H',
    side: 'F',
    net: { type: 'net', value: 'NET' },
  },
  body: p => `
  (footprint "header_extra_pin"
    (layer "${p.side}.Cu")
    ${p.at}
    (property "Reference" "${p.ref}"
      (at 0 -2.2 ${p.r})
      (layer "${p.side}.SilkS")
      ${p.ref_hide}
      (effects (font (size 0.8 0.8) (thickness 0.15)))
    )
    (attr through_hole)
    (pad "1" thru_hole oval (at 0 0 ${p.r}) (size 1.7 1.7) (drill 1) (layers "*.Cu" "*.Mask") ${p.net.str})
    (fp_text user "${p.net.name}" (at 0 1.8 ${90 + p.r}) (unlocked yes) (layer "${p.side}.SilkS")
      (effects (font (size 1 1) (thickness 0.15)) (justify right))
    )
  )
  `
}
