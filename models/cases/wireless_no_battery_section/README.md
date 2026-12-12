# wireless_no_battery_section

The wireless Oso is made with the battery section in mind. This case is for
those who want the battery under the nice!nano instead, inside the MCU
cover. Without the battery section, the walls can be low all around the
case. This specific case is untested.

- The MCU cover and the USB cutout are a guess, for a 301230 battery: both
  sit 3 mm higher than in the other wireless cases.
- Choose the nice!nano sockets and headers yourself, so the battery fits
  under it. Then set `mcu_height` and `usb_cutout_height` in `config.json`
  to match.
- To test print only the MCU section first, use the crop feature
  (`test.crop` in `config.json`). `watch/cropped/config.json` has an example.
