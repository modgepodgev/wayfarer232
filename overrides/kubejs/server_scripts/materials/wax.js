ServerEvents.recipes((event) => {
  const wax = "wayfarer:wax";

  global.compress(event, wax, "wayfarer:wax_block");

  event.shaped("wayfarer:beekeeper_helmet", ["MMM", "MSM", " H "], {
    H: wax,
    M: "farmersdelight:canvas",
    S: "farmersdelight:straw_bale",
  });
  event.shaped("wayfarer:beekeeper_chestplate", global.armorPatterns.chestplate, {
    H: wax,
    M: "farmersdelight:canvas",
  });
  event.shaped("wayfarer:beekeeper_leggings", global.armorPatterns.leggings, {
    H: wax,
    M: "farmersdelight:canvas",
  });
  event.shaped("wayfarer:beekeeper_boots", ["M M", "LHL"], {
    H: wax,
    M: "farmersdelight:canvas",
    L: "leather",
  });

  global.removeIds(event, [
    "supplementaries:soap",
    "leather",
    "nomansland:integration/farmersdelight/resin_oil_bottle",
  ]);

  global.cooking(event, ["porkchop"], wax, 100, 0.1);
  global.cooking(event, ["honeycomb"], { id: wax, count: 2 }, 50, 0.1);
  global.cooking(event, [wax, "supplementaries:ash", "supplementaries:ash"], "supplementaries:soap", 100, 0.3);
  global.cooking(event, ["nomansland:resin", "nomansland:resin", wax], "nomansland:resin_oil_bottle", 100, 0.7, "glass_bottle");

  event.shapeless("leather", [wax, "rotten_flesh", "supplementaries:ash"]);

  global.swapInput(event, [
    "candle",
    "passager:seal_stamp",
    "caverns_and_chasms:waxed_oxidized_copper_golem_from_honeycomb",
    "brewinandchewin:distillery",
  ], "honeycomb", wax);
  event.replaceInput({ input: "#wayfarer:waxable_in_crafting" }, "honeycomb", wax);

  global.reshaped(event, "brewinandchewin:keg", ["PIP", "TBW", "PIP"], {
    P: "#planks",
    B: "barrel",
    I: "iron_ingot",
    W: wax,
    T: "nomansland:tap",
  });
  global.reshaped(event, "brewinandchewin:aging_cask", ["IPI", "WBW", "IPI"], {
    P: "#planks",
    B: "barrel",
    I: "iron_ingot",
    W: wax,
  });
  global.reshaped(event, "brewinandchewin:bottle_rack", ["PPP", " W ", "PPP"], {
    P: "#planks",
    W: wax,
  });

  event.shaped("wayfarer:bee_smoker", [" N ", "NFC", " N "], {
    C: "farmersdelight:canvas",
    F: "campfire",
    N: "iron_ingot",
  });
});

ServerEvents.tags("item", (event) => {
  event.add("wayfarer:prioritizes_fuel_slot", "nomansland:resin");
  ["", "exposed_", "weathered_", "oxidized_"].forEach((stage) => {
    event.add("wayfarer:waxable_in_crafting", [
      stage ? `${stage}copper` : "copper_block",
      `${stage}cut_copper`,
      `${stage}cut_copper_stairs`,
      `${stage}cut_copper_slab`,
      `${stage}copper_door`,
      `${stage}copper_trapdoor`,
      `${stage}copper_bulb`,
      `${stage}copper_grate`,
      `${stage}chiseled_copper`,
      `blockbox:${stage}copper_pillar`,
      `blockbox:${stage}copper_bars`,
      `blockbox:${stage}copper_bars_sliding_door`,
      `caverns_and_chasms:${stage}copper_bricks`,
      `caverns_and_chasms:${stage}chiseled_copper_bricks`,
      `caverns_and_chasms:${stage}lift_pressure_plate`,
      `caverns_and_chasms:${stage}lift_button`,
      `caverns_and_chasms:${stage}copper_chain`,
      `caverns_and_chasms:${stage}copper_lantern`,
      `caverns_and_chasms:${stage}floodlight`,
      `create:${stage}copper_shingles`,
      `create:${stage}copper_tiles`,
    ]);
  });

  event.removeAll("passager:wax");
  event.add("passager:wax", "wayfarer:wax");

  event.remove("ragdoll:embalms_corpses", "honeycomb");
  event.add("ragdoll:embalms_corpses", "wayfarer:wax");
});

LootJS.modifiers((event) => {
  event
    .addEntityModifier(["pig", "hoglin"])
    .addLoot("wayfarer:wax")
    .setCount([0, 1]);
  event
    .addEntityModifier("polar_bear")
    .addLoot("wayfarer:wax")
    .setCount([1, 2]);
});
