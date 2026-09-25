// Extra 2.54 mm THT pin beside the nice!view header.

module.exports = {
  params: {
    designator: 'H',
    side: 'F',
    P19: { type: 'net', value: 'P19' },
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
    (pad "1" thru_hole circle (at 0 0 ${p.r}) (size 1.7 1.7) (drill 1) (layers "*.Cu" "*.Mask") ${p.P19.str})
    (fp_text user "${p.P19.name}" (at 0 2.2 ${p.r}) (unlocked yes) (layer "${p.side}.SilkS")
      (effects (font (size 0.8 0.8) (thickness 0.15)))
    )
  )
  `
}
