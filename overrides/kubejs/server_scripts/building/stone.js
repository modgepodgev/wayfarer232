ServerEvents.tags("item", (event) => {
  event.add("c:glass_blocks/colorless", "blockbox:rough_glass");
  event.add("c:glass_blocks/cheap", "blockbox:rough_glass");
});

ServerEvents.recipes((event) => {
  event.shaped("8x mud", ["CCC", "CWC", "CCC"], {
    W: "#wayfarer:water_crafting",
    C: "dirt",
  });

  event.remove({ id: "blockbox:rough_glass_from_stonecutting" });
  event.smelting("blockbox:rough_glass", "glass").xp(0.0);

  event.smelting("supplementaries:ash", "#saplings").xp(0.0);
  event.shaped("3x supplementaries:ash_bricks", ["BA", "AB"], {
    B: "brick",
    A: "supplementaries:ash",
  });

  global.grinding(event, "terracotta", "red_sand", 1, 0.3, 1);

  global.swapInput(event, "abundant_atmosphere:mossy_polished_deepslate_from_cobbled", "abundant_atmosphere:mossy_cobbled_deepslate", "abundant_atmosphere:mossy_deepslate");

  global.swapInput(event, "abundant_atmosphere:calcite_tiles", "abundant_atmosphere:polished_calcite", "caverns_and_chasms:calcite_bricks");
  event.shaped("4x caverns_and_chasms:calcite_bricks", ["BB", "BB"], {
    B: "abundant_atmosphere:polished_calcite",
  });
  event.shaped("2x caverns_and_chasms:calcite_pillar", ["B", "B"], {
    B: "abundant_atmosphere:polished_calcite",
  });

  global.swapInput(event, "abundant_atmosphere:dripstone_tiles", "abundant_atmosphere:polished_dripstone", "caverns_and_chasms:dripstone_bricks");
  event.shaped("4x caverns_and_chasms:dripstone_bricks", ["BB", "BB"], {
    B: "abundant_atmosphere:polished_dripstone",
  });

  global.swapInput(event, "caverns_and_chasms:tuff_pillar", "caverns_and_chasms:tuff_bricks", "caverns_and_chasms:polished_tuff");
  global.swapInput(event, "caverns_and_chasms:schist_pillar", "tuff_bricks", "polished_tuff");
  global.swapInput(event, "caverns_and_chasms:cylindrite_pillar", "caverns_and_chasms:cylindrite_bricks", "caverns_and_chasms:polished_cylindrite");
  global.swapInput(event, "caverns_and_chasms:cassiterite_pillar", "caverns_and_chasms:cassiterite_bricks", "caverns_and_chasms:polished_cassiterite");

  global.reshaped(event, "4x caverns_and_chasms:schist", ["ST", "TS"], {
    S: "stone",
    T: "tuff",
  });
  global.reshaped(event, "4x caverns_and_chasms:cylindrite", ["DB", "BD"], {
    D: "deepslate",
    B: "blackstone",
  });
  global.reshaped(event, "4x caverns_and_chasms:cassiterite", ["CB", "BC"], {
    C: "caverns_and_chasms:cylindrite",
    B: "blackstone",
  });

  global.removeIds(event, ["caverns_and_chasms:calcite", "caverns_and_chasms:tuff"]);
});
