# wireless_no_battery_section

The wireless Oso is made with the battery section in mind. This case is for
those who want the battery under the nice!nano instead, inside the MCU
cover. Without the battery section, the walls can be low all around the
case. This specific case is untested.

- The MCU cover and the USB cutout are a guess, for a 301230 battery: both
  sit 3 mm higher than in the other wireless cases.
- The nice!nano's sockets and headers are up to the builder, as long as the
  battery fits under it. `mcu_height` and `usb_cutout_height` in
  `config.json` then have to match.
- The crop feature (`test.crop` in `config.json`) test-prints only the MCU
  section first. `watch/cropped/config.json` has an example.
