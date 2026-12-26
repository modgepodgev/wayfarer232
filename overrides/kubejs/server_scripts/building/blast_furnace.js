ServerEvents.recipes((event) => {
  event.shaped("wayfarer:bloomery", ["MMM", "MFM", "AAA"], {
    A: "wayfarer:bone_ash",
    M: ["packed_mud", "mud_bricks"],
    F: "furnace",
  });

  event.shaped("wayfarer:blast_furnace", ["CMC", "CFC", "IPI"], {
    C: "wayfarer:clinker_bricks",
    M: "supplementaries:slidy_block",
    F: "furnace",
    I: "iron_ingot",
    P: "create:iron_sheet",
  });

  event.smelting("wayfarer:clinker_bricks", "clayworks:terracotta_bricks");
  global.baking(event, "clayworks:terracotta_bricks", "wayfarer:clinker_bricks", 1);
  event.smelting("wayfarer:clinker_tile", "clayworks:glazed_terracotta");
  global.baking(event, "clayworks:glazed_terracotta", "wayfarer:clinker_tile", 1);

  event.shaped("4x wayfarer:clinker_bricks", ["CC", "CC"], {
    C: "wayfarer:clinker_tile",
  });
  event.shaped("4x wayfarer:mosaic_clinker_tile", ["BB", "CC"], {
    C: "wayfarer:clinker_tile",
    B: "wayfarer:clinker_bricks",
  });
  event.shaped("2x wayfarer:clinker_pillar", ["B", "C"], {
    C: "wayfarer:clinker_tile",
    B: "wayfarer:mosaic_clinker_tile",
  });
  global.chiseled(event, "wayfarer:chiseled_clinker_tile", "wayfarer:clinker_tile");

  [
    ["clinker_tile", "chiseled_clinker_tile"],
    ["clinker_tile", "clinker_bricks"],
    ["clinker_bricks", "clinker_pillar"],
    ["clinker_tile", "clinker_pillar"],
  ].forEach((pair) => {
    event.stonecutting(`wayfarer:${pair[1]}`, `wayfarer:${pair[0]}`)
      .id(`wayfarer:${pair[1]}_from_${pair[0]}_stonecutting`);
  });
});

ServerEvents.tags("item", (event) => {
  event.add("wayfarer:blast_furnace_allowed", ["coal", "charcoal", "wayfarer:coke_coal"]);
  event.add("wayfarer:blast_furnace_efficient", "wayfarer:coke_coal");
  event.add("wayfarer:allowed_fuel", "#wayfarer:blast_furnace_allowed");
});
