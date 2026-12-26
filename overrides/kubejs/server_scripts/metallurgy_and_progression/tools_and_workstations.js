ServerEvents.recipes((event) => {
  global.reshaped(event, "shears", ["LB", "B "], {
    B: "#wayfarer:generic_metal_ingot",
    L: "leather",
  });

  global.reshaped(event, "brush", ["FFF", " L ", " A "], {
    F: "feather",
    L: "leather",
    A: "stick",
  });

  global.reshaped(event, "supplementaries:wrench", ["II", " I", " I"], {
    I: "iron_ingot",
  });

  event.shaped("wayward:depth_meter", [" I ", "IRI", " I "], {
    I: "copper_ingot",
    R: "redstone",
  });

  event.shaped("wayfarer:workbench", ["IRI", "CXC", "DDD"], {
    D: "iron_ingot",
    X: "chest",
    C: "leather",
    I: "wayfarer:tin_ingot",
    R: "crafting_table",
  });

  event.shaped("wayfarer:crucible", ["T T", "T T", "TTT"], {
    T: "terracotta",
  });

  event.shaped("wayfarer:unfired_ingot_mould", ["C C", "CCC"], { C: "clay_ball" }).id("wayfarer:unfired_ingot_mould");
  event.shaped("wayfarer:unfired_plate_mould", ["CCC", "C C"], { C: "clay_ball" }).id("wayfarer:unfired_plate_mould");
  ["ingot", "plate"].forEach((shape) => {
    event.smelting(`wayfarer:${shape}_mould`, `wayfarer:unfired_${shape}_mould`)
      .xp(0.1)
      .cookingTime(200)
      .id(`wayfarer:${shape}_mould`);
    global.baking(event, `wayfarer:unfired_${shape}_mould`, `wayfarer:${shape}_mould`, 1);
  });
});
