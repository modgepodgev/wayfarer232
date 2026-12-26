ServerEvents.recipes((event) => {
  event.smelting("wayfarer:rubber", "nether_wart");

  event.shaped("create:cardboard_sword", ["RRR", " S ", " S "], {
    S: "stick",
    R: "wayfarer:rubber",
  });

  //event.shapeless("wayfarer:rubber_block", ["9x wayfarer:rubber"]);
  //event.shapeless("9x wayfarer:rubber", ["wayfarer:rubber_block"]);
  global.compress(event, "wayfarer:rubber", "wayfarer:rubber_block");

  global.reshaped(event, "create:belt_connector", ["RRR"], {
    R: "wayfarer:rubber",
  }, "create:crafting/kinetics/belt_connector");

  global.reshaped(event, "3x blocksabound:bumper", ["RRR", "RIR", "   "], {
    R: "wayfarer:rubber",
    I: "blocksabound:reinforced_iron",
  });
  global.reshaped(event, "blocksabound:wheel", [" R ", "RSR", " R "], {
    R: "wayfarer:rubber",
    S: "stick",
  });
  [
    ["offroad:small_tire", [" R ", "RSR", " R "], "wayfarer:rubber"],
    ["offroad:tire", ["RRR", "RSR", "RRR"], "wayfarer:rubber"],
    ["offroad:large_tire", [" R ", "RSR", " R "], "create:belt_connector"],
    ["offroad:monstrous_tire", ["RRR", "RSR", "RRR"], "create:belt_connector"],
  ].forEach((tire) => {
    global.reshaped(event, tire[0], tire[1], {
      S: "create:shaft",
      R: tire[2],
    });
  });

  global.reshaped(event, "4x caverns_and_chasms:blunt_arrow", ["R", "S", "F"], {
    R: "wayfarer:rubber",
    S: "stick",
    F: "feather",
  });

  global.reshaped(event, "etched:music_label", [" R ", "RSR", " R "], {
    R: "wayfarer:rubber",
    S: "wayfarer:scribing_tools",
  });

  global.reshaped(event, "caverns_and_chasms:bouncer", ["RRR", "RCR", "RRR"], {
    R: "wayfarer:rubber",
    C: "create:brass_casing",
  });

  global.reshaped(event, "3x minecraft:glass_bottle", [" R ", "G G", " G "], {
    R: ["wayfarer:rubber", "farmersdelight:tree_bark"],
    G: "#c:glass_blocks",
  });
});
