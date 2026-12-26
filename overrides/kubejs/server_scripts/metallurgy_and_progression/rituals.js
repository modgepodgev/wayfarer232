ServerEvents.recipes((event) => {

  event.shaped("wayfarer:arcane_workbench", ["DCD", "LTL", "SPS"], {
    S: "supplementaries:slidy_block",
    P: "nether_star",
    D: "diamond",
    L: "leather",
    T: "wayfarer:arcane_tome",
    C: "crafting_table",
  });

  global.reshaped(event, "wayfarer:altar", ["S", "C", "S"], {
    S: "stone_bricks",
    C: "chiseled_stone_bricks",
  }, "supplementaries:pedestal");

  event.shaped("wayfarer:offering_basin", ["S S", " C "], {
    S: "stone_bricks",
    C: "chiseled_stone_bricks",
  });

  event.shaped( "wayfarer:sacrificial_altar", [" L ","SCS"], {
    S: "stone_bricks",
    C: "chiseled_stone_bricks",
    L: "wayfarer:lifesalt"
  });



});

LootJS.modifiers((event) => {
  ["redstone_ore", "deepslate_redstone_ore"].forEach((ore) => {
    event.addBlockModifier(ore).randomChance(0.15).replaceLoot("redstone", LootEntry.of("wayfarer:cinnabar", [1]));
  });
});
