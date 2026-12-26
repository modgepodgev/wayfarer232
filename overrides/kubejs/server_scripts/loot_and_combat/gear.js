ServerEvents.recipes((event) => {
  event.shaped("wayfarer:mining_helmet", [" C ", "BBB", "GHG"], {
    G: "leather",
    B: "create:iron_sheet",
    C: "#candles",
    H: "leather_helmet",
  });

  event.shaped("caverns_and_chasms:cowl", ["LLL", "L L", "SLS"], {
    L: "leather",
    S: "string",
  });

  event.shaped("wayfarer:gauntlet", ["II", "LL", "BB"], {
    B: "leather",
    L: "wayfarer:lead_ingot",
    I: "iron_ingot",
  });


  global.reshaped(event, "create:goggles", ["LLL", "GIG"], {
    L: "leather",
    G: "#c:glass_blocks",
    I: "create:golden_sheet",
  }, "create:crafting/kinetics/goggles");
  global.reshaped(event, "aeronautics:aviators_goggles", ["LLL", "GIG"], {
    L: "leather",
    G: "#c:glass_blocks",
    I: "wayfarer:titanium_plate",
  });

  global.reshaped(event, "shieldexp:iron_shield", ["SLS", "LIL", "SLS"], {
    S: "iron_nugget",
    L: "create:iron_sheet",
    I: "iron_ingot",
  });
  global.reshaped(event, "shieldexp:golden_shield", ["SLS", "LLL", "SLS"], {
    S: "iron_ingot",
    L: "leather",
  });

  event.shaped("supplementaries:quiver", ["L L", "LAL", "ILI"], {
    I: "iron_ingot",
    L: "leather",
    A: "arrow",
  });

  global.reshaped(event, "tnt", ["SS", "SS"], {
    S: "nomansland:explosive",
  });

  global.reshaped(event, "spectral_arrow", ["G", "A", "G"], {
    A: "minecraft:arrow",
    G: "minecraft:glowstone_dust",
  });
});
