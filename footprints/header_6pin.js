// 6-pin 2.54 mm THT row (nice!view-compatible pitch; sixth pin on the right).

module.exports = {
  params: {
    designator: 'H',
    side: 'F',
    MOSI: { type: 'net', value: 'MOSI' },
    SCK: { type: 'net', value: 'SCK' },
    VCC: { type: 'net', value: 'VCC' },
    GND: { type: 'net', value: 'GND' },
    CS: { type: 'net', value: 'CS' },
    P19: { type: 'net', value: 'P19' },
  },
  body: p => `
  (footprint "header_6pin"
    (layer "${p.side}.Cu")
    ${p.at}
    (property "Reference" "${p.ref}"
      (at 0 20 ${p.r})
      (layer "${p.side}.SilkS")
      ${p.ref_hide}
      (effects (font (size 1 1) (thickness 0.15)))
    )
    (attr through_hole)
    (pad "1" thru_hole oval (at -5.08 16.7 ${270 + p.r}) (size 1.7 1.7) (drill 1) (layers "*.Cu" "*.Mask") ${p.MOSI.str})
    (pad "2" thru_hole oval (at -2.54 16.7 ${270 + p.r}) (size 1.7 1.7) (drill 1) (layers "*.Cu" "*.Mask") ${p.SCK.str})
    (pad "3" thru_hole oval (at 0 16.7 ${270 + p.r}) (size 1.7 1.7) (drill 1) (layers "*.Cu" "*.Mask") ${p.VCC.str})
    (pad "4" thru_hole oval (at 2.54 16.7 ${270 + p.r}) (size 1.7 1.7) (drill 1) (layers "*.Cu" "*.Mask") ${p.GND.str})
    (pad "5" thru_hole circle (at 5.08 16.7 ${270 + p.r}) (size 1.7 1.7) (drill 1) (layers "*.Cu" "*.Mask") ${p.CS.str})
    (pad "6" thru_hole oval (at 7.62 16.7 ${270 + p.r}) (size 1.7 1.7) (drill 1) (layers "*.Cu" "*.Mask") ${p.P19.str})
    (fp_line (start -6.41 15.37) (end -6.41 18.03) (layer "${p.side}.SilkS") (stroke (width 0.12) (type solid)))
    (fp_line (start 8.95 18.03) (end -6.41 18.03) (layer "${p.side}.SilkS") (stroke (width 0.12) (type solid)))
    (fp_line (start 8.95 15.37) (end 8.95 18.03) (layer "${p.side}.SilkS") (stroke (width 0.12) (type solid)))
    (fp_line (start 8.95 15.37) (end -6.41 15.37) (layer "${p.side}.SilkS") (stroke (width 0.12) (type solid)))
    (fp_text user "${p.MOSI.name}" (at -5.08 18.5 ${90 + p.r}) (unlocked yes) (layer "${p.side}.SilkS")
      (effects (font (size 1 1) (thickness 0.15)) (justify right))
    )
    (fp_text user "${p.SCK.name}" (at -2.48 18.5 ${90 + p.r}) (unlocked yes) (layer "${p.side}.SilkS")
      (effects (font (size 1 1) (thickness 0.15)) (justify right))
    )
    (fp_text user "${p.VCC.name}" (at 0.15 18.5 ${90 + p.r}) (unlocked yes) (layer "${p.side}.SilkS")
      (effects (font (size 1 1) (thickness 0.15)) (justify right))
    )
    (fp_text user "${p.GND.name}" (at 2.62 18.5 ${90 + p.r}) (unlocked yes) (layer "${p.side}.SilkS")
      (effects (font (size 1 1) (thickness 0.15)) (justify right))
    )
    (fp_text user "${p.CS.name}" (at 5.12 18.5 ${90 + p.r}) (unlocked yes) (layer "${p.side}.SilkS")
      (effects (font (size 1 1) (thickness 0.15)) (justify right))
    )
    (fp_text user "${p.P19.name}" (at 7.66 18.5 ${90 + p.r}) (unlocked yes) (layer "${p.side}.SilkS")
      (effects (font (size 1 1) (thickness 0.15)) (justify right))
    )
    (fp_line (start 9.42 14.9) (end 9.42 18.45) (layer "${p.side}.CrtYd") (stroke (width 0.15) (type solid)))
    (fp_line (start 9.42 18.45) (end -6.82 18.45) (layer "${p.side}.CrtYd") (stroke (width 0.15) (type solid)))
    (fp_line (start -6.82 18.45) (end -6.82 14.9) (layer "${p.side}.CrtYd") (stroke (width 0.15) (type solid)))
    (fp_line (start -6.82 14.9) (end 9.42 14.9) (layer "${p.side}.CrtYd") (stroke (width 0.15) (type solid)))
    (fp_line (start 5.4 13.4) (end 5.4 -11.9) (layer Dwgs.User) (stroke (width 0.15) (type solid)))
    (fp_line (start -5.4 13.4) (end -5.4 -11.9) (layer Dwgs.User) (stroke (width 0.15) (type solid)))
    (fp_line (start 5.4 -11.9) (end -5.4 -11.9) (layer Dwgs.User) (stroke (width 0.15) (type solid)))
    (fp_line (start -5.4 13.4) (end 5.4 13.4) (layer Dwgs.User) (stroke (width 0.15) (type solid)))
    (fp_line (start -7 -18) (end 7 -18) (layer Dwgs.User) (stroke (width 0.15) (type solid)))
    (fp_line (start 7 18) (end -7 18) (layer Dwgs.User) (stroke (width 0.15) (type solid)))
    (fp_line (start -7 18) (end -7 -18) (layer Dwgs.User) (stroke (width 0.15) (type solid)))
    (fp_line (start 7 18) (end 7 -18) (layer Dwgs.User) (stroke (width 0.15) (type solid)))
  )
  `
}
