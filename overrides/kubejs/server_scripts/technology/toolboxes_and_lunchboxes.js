ServerEvents.recipes((event) => {
  global.swapInput(event, "caverns_and_chasms:toolbox", "copper_block", "copper_ingot");

  ["exposed_", "weathered_", "oxidized_", "waxed_", "waxed_exposed_", "waxed_weathered_", "waxed_oxidized_"].forEach((variant) => {
    global.removeIds(event, [`caverns_and_chasms:${variant}toolbox`, `caverns_and_chasms:${variant}toolbox_from_honeycomb`]);
  });

  [
    ["toolbox", "#wayfarer:toolboxes", "caverns_and_chasms:toolbox"],
    ["lunchbox", "#wayfarer:lunchboxes", "supplementaries:lunch_basket"],
  ].forEach((kind) => {
    global.dyes.forEach((dye) => {
      global.craftingTransfer(event, `wayfarer:${dye}_${kind[0]}`, kind[0], kind[1], `${dye}_dye`, `wayfarer:${dye}_${kind[0]}`);
    });
    global.craftingTransfer(event, `wayfarer:${kind[0]}_from_soap`, kind[0], kind[1], "supplementaries:soap", kind[2]);
  });
});

ServerEvents.tags("item", (event) => {
  event.add("wayfarer:toolboxes", ["caverns_and_chasms:toolbox"].concat(global.dyes.map((dye) => `wayfarer:${dye}_toolbox`)));
  event.add("wayfarer:lunchboxes", ["supplementaries:lunch_basket"].concat(global.dyes.map((dye) => `wayfarer:${dye}_lunchbox`)));
  event.remove("dyeable", "supplementaries:lunch_basket");

  event.add("caverns_and_chasms:additional_toolbox_tools", [
    /.boat.*/,
    /.sled.*/,
    "nomansland:ancient_bronze_mask",
    "nomansland:ancient_bronze_chisel",
    "nomansland:ritual_pick",
    "nomansland:ancestral_oath_sword",
    "wayfarer:ancient_blessing",
    "wayfarer:mark_of_friendship",
    "bucket",
    "water_bucket",
    "cod_bucket",
    "salmon_bucket",
    "nomansland:billhook_bass_bucket",
    "upgrade_aquatic:pike_bucket",
    "upgrade_aquatic:perch_bucket",
    "upgrade_aquatic:lionfish_bucket",
    "caverns_and_chasms:cavefish_bucket",
    "tropical_fish_bucket",
    "pufferfish_bucket",
    "axolotl_bucket",
    "upgrade_aquatic:nautilus_bucket",
    "upgrade_aquatic:squid_bucket",
    "upgrade_aquatic:glow_squid_bucket",
    "tadpole_bucket",
    "lava_bucket",
    "powder_snow_bucket",
    "milk_bucket",
    "aeronautics:levitite_blend_bucket",
    "create:honey_bucket",
    "create:chocolate_bucket",
    "nomansland:cave_carp_bucket",
    "compass",
    "recovery_compass",
    "clock",
    "wayward:depth_meter",
    "goat_horn",
    "horseman:copper_horn",
    "caverns_and_chasms:copper_horn",
    "create:goggles",
    "wayfarer:spoon",
    "wayfarer:sanity_meter",
    "aeronautics:aviators_goggles",
    "map",
    "filled_map",
    "supplementaries:slice_map",
    "map_atlases:atlas",
    "create:clipboard",
    "writable_book",
    "written_book",
    "exposure:camera",
    "exposure:camera_stand",
    "exposure:album",
    "exposure:signed_album",
    "exposure:black_and_white_film",
    "exposure:color_film",
    "exposure:developed_black_and_white_film",
    "exposure:developed_color_film",
    "exposure:photograph",
    "exposure:aged_photograph",
    "exposure:stacked_photographs",
    "wayfarer:discharged_matrix",
    "portablehole:portable_hole",
    "saddle",
    "wayfarer:allay_calling_bell",
    "wayfarer:vex_calling_bell",
    "caverns_and_chasms:rat_flute",
    "supplementaries:bubble_blower",
    "supplementaries:quiver",
    "nomansland:gas_mask",
    "minecart",
    "chest_minecart",
    "furnace_minecart",
    "hopper_minecart",
    "tnt_minecart",
    "totem_of_undying",
    "bundle",
    "spyglass",
    "caverns_and_chasms:packing_container",
    "caverns_and_chasms:bone_flute",
    "create:schematic",
    "supplementaries:flute",
    "nomansland:bandage",
    "nomansland:antidote_bandage",
    "nomansland:medicinal_bandage",
    "nomansland:warding_bandage",
    "wayward:bedroll",
    "#wayfarer:lunchboxes",
  ]);
});

ServerEvents.tags("block", (event) => {
  event.add("wayfarer:unwaxable", ["", "exposed_", "weathered_", "oxidized_"].map((stage) => `caverns_and_chasms:${stage}toolbox`));
});
