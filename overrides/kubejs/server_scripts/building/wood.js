ServerEvents.recipes((event) => {
  const furniture = (table, shutter, planks) => {
    global.reshaped(event, table, ["PPP", "S S", "S S"], {
      S: "stick",
      P: planks,
    });
    global.reshaped(event, `4x ${shutter}`, ["PPS", "PPS", "PPS"], {
      P: planks,
      S: "stick",
    });
  };

  const signs = (sign, hangingSign, waySign, planks) => {
    event.shaped(`3x ${sign}`, ["PP", "XS"], {
      X: "wayfarer:scribing_tools",
      S: "stick",
      P: planks,
    });
    event.shaped(`3x ${hangingSign}`, ["XC", "PP"], {
      X: "wayfarer:scribing_tools",
      C: "chain",
      P: planks,
    });
    event.shaped(`3x ${waySign}`, [" X ", "PPP"], {
      X: "wayfarer:scribing_tools",
      P: planks,
    });
  };

  global.woods.vanilla.forEach((wood) => {
    furniture(`another_furniture:${wood}_table`, `another_furniture:${wood}_shutter`, `${wood}_planks`);
    signs(`${wood}_sign`, `${wood}_hanging_sign`, `supplementaries:way_sign_${wood}`, `${wood}_planks`);
  });

  global.woods.modded.forEach((id) => {
    const mod = id.split(":")[0];
    const wood = id.split(":")[1];
    furniture(`everycomp:af/${mod}/${wood}_table`, `everycomp:af/${mod}/${wood}_shutter`, `${id}_planks`);
    signs(`${id}_sign`, `${id}_hanging_sign`, `supplementaries:${mod}/way_sign_${wood}`, `${id}_planks`);
  });

  event.remove({
    not: { mod: "farmersdelight" },
    output: "#wayfarer:all_signs",
  });

  const driftwood = "upgrade_aquatic:driftwood_planks";
  event.shapeless("supplementaries:upgrade_aquatic/cannon_boat_driftwood", ["supplementaries:cannon", "upgrade_aquatic:driftwood_boat"]);
  event.shaped("snowyspirit:upgrade_aquatic/sled_driftwood", ["PPS", "SSS"], {
    P: driftwood,
    S: "stick",
  });
  event.shaped("2x everycomp:c/upgrade_aquatic/driftwood_window", [" P ", "PSP"], {
    P: driftwood,
    S: "glass",
  });
  event.shaped("16x everycomp:c/upgrade_aquatic/driftwood_window_pane", ["PPP", "PPP"], {
    P: "everycomp:c/upgrade_aquatic/driftwood_window",
  });
  event.shaped("3x everycomp:af/upgrade_aquatic/driftwood_chair", ["P ", "PP", "SS"], {
    P: driftwood,
    S: "stick",
  });
  event.shaped("3x everycomp:af/upgrade_aquatic/driftwood_shelf", ["PPP", "S  "], {
    P: driftwood,
    S: "stick",
  });
  event.shaped("everycomp:af/upgrade_aquatic/driftwood_drawer", ["PPP", "PSP", "PPP"], {
    P: driftwood,
    S: "stick",
  });
  event.shaped("3x everycomp:af/upgrade_aquatic/driftwood_bench", ["S  ", "PPP", "S S"], {
    P: driftwood,
    S: "stick",
  });
  event.shaped("3x everycomp:nml/upgrade_aquatic/trimmed_driftwood_planks", ["P", "P", "P"], {
    P: driftwood,
  });

  [
    ["wayfarer:azalea_palisade", "caverns_and_chasms:azalea_log"],
    ["wayfarer:stripped_azalea_palisade", "caverns_and_chasms:stripped_azalea_log"],
    ["wayfarer:driftwood_palisade", "upgrade_aquatic:stripped_driftwood_log"],
  ].forEach((palisade) => {
    event.shaped(`12x ${palisade[0]}`, ["###", "###"], {
      "#": palisade[1],
    });
  });

  global.reshaped(event, "3x another_furniture:oak_flower_box", ["PDP", "PPP"], {
    P: "#planks",
    D: "dirt",
  });

  // global.swapInput(event, "envelope:oak_pigeonhole", "oak_planks", "#planks");
  // global.swapInput(event, "envelope:oak_pigeonhole", "hay_block", "incubation:hay_nest");
});

ServerEvents.tags("item", (event) => {
  event.add("wayfarer:all_signs", ["#signs", "#hanging_signs", "#supplementaries:way_signs"]);
});
