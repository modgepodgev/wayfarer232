ServerEvents.recipes((event) => {
  const nugget = "#wayfarer:generic_metal_nugget";
  const cobbleBricks = ["nomansland:cobblestone_bricks", "nomansland:cobbled_deepslate_bricks"];

  global.swapInput(event, "blocksabound:tawny_plate", "gold_nugget", "wayfarer:bronze_nugget");
  global.swapInput(event, "blocksabound:pyrite_plate", "iron_nugget", "wayfarer:tin_nugget");
  global.swapInput(event, ["nomansland:building/lunar_tiles", "nomansland:building/large_lunar_tile"], "iron_nugget", "wayfarer:silver_nugget");

  global.swapInput(event, "copper_ingot", "copper_block", "wayfarer:copper_block");
  event.replaceOutput({ id: "copper_block" }, "copper_block", "wayfarer:copper_block");
  event.remove({ id: "copper_ingot_from_waxed_copper_block" });
  event.shaped("10x copper_block", ["CC", "CC"], {
    C: "copper_ingot",
  });

  event.remove({ id: "create:andesite_ladder_from_andesite_alloy_stonecutting" });
event.shaped("6x create:andesite_ladder", ["N N", "NNN", "N N"], {
    N: "#wayfarer:generic_metal_nugget"
  });

  global.reshaped(event, "6x blocksabound:reinforced_iron", [" N ", "NIN", " N "], {
    N: nugget,
    I: "iron_ingot",
  });
  global.reshaped(event, "6x blockbox:chiseled_gold", [" N ", "NIN", " N "], {
    N: "gold_nugget",
    I: "gold_ingot",
  });

  global.reshaped(event, "8x blocksabound:pipe", [" S ", "S S", " S "], {
    S: "create:iron_sheet",
  });
  global.reshaped(event, "blocksabound:hatch", ["S", " ", "S"], {
    S: "create:iron_sheet",
  });

  global.reshaped(event, "2x create:industrial_iron_block", ["IA", "AI"], {
    A: "blocksabound:reinforced_iron",
    I: "blocksabound:tar",
  }, "create:industrial_iron_block_from_ingots_iron_stonecutting");
  global.reshaped(event, "3x create:industrial_iron_window", ["AGA"], {
    G: "#c:glass_blocks/colorless",
    A: "create:industrial_iron_block",
  });
  global.reshaped(event, "2x create:weathered_iron_block", ["IA", "AI"], {
    A: "supplementaries:ash",
    I: "create:industrial_iron_block",
  }, "create:weathered_iron_block_from_ingots_iron_stonecutting");
  global.reshaped(event, "3x create:weathered_iron_window", ["AGA"], {
    G: "#c:glass_blocks/colorless",
    A: "create:weathered_iron_block",
  });
  global.reshaped(event, "8x create:metal_girder", [" A ", "AAA", " A "], {
    A: "create:industrial_iron_block",
  }, "create:crafting/kinetics/metal_girder");

  ["iron", "gold", "tin", "silver"].forEach((metal) => {
    global.removeIds(event, [`caverns_and_chasms:${metal}_bricks`, `caverns_and_chasms:chiseled_${metal}_bricks`]);
  });
  global.removeIds(event, ["", "exposed_", "weathered_", "oxidized_", "waxed_", "waxed_exposed_", "waxed_weathered_", "waxed_oxidized_"]
    .map((stage) => `caverns_and_chasms:${stage}chiseled_copper_bricks`)
    .concat(["caverns_and_chasms:copper_bricks"]));

  const bricks = (bricks, chiseled, material) => {
    event.shaped(`8x ${bricks}`, ["BBB", "BNB", "BBB"], {
      B: cobbleBricks,
      N: material,
    });
    global.chiseled(event, chiseled, bricks);
  };

  [
    ["caverns_and_chasms", "iron", "iron_nugget"],
    ["caverns_and_chasms", "gold", "gold_nugget"],
    ["caverns_and_chasms", "copper", "wayfarer:copper_nugget"],
    ["caverns_and_chasms", "tin", "wayfarer:tin_nugget"],
    ["caverns_and_chasms", "silver", "wayfarer:silver_nugget"],
    ["wayfarer", "bronze", "wayfarer:bronze_nugget"],
    ["wayfarer", "lead", "wayfarer:lead_nugget"],
    ["wayfarer", "titanium", "wayfarer:titanium_nugget"],
    ["wayfarer", "steel", "wayfarer:steel_nugget"],
    ["wayfarer", "mercury", "wayfarer:mercury_droplet"],
  ].forEach((set) => {
    bricks(`${set[0]}:${set[1]}_bricks`, `${set[0]}:chiseled_${set[1]}_bricks`, set[2]);
  });

  ["exposed_", "weathered_", "oxidized_", "waxed_", "waxed_exposed_", "waxed_weathered_", "waxed_oxidized_"].forEach((stage) => {
    global.chiseled(event, `caverns_and_chasms:${stage}chiseled_copper_bricks`, `caverns_and_chasms:${stage}copper_bricks`);
  });

  event.shaped("2x wayfarer:aged_bronze_bricks", ["PB", "BP"], {
    B: "wayfarer:bronze_bricks",
    P: "wayfarer:patina",
  });
  global.chiseled(event, "wayfarer:chiseled_aged_bronze_bricks", "wayfarer:aged_bronze_bricks");

  event.shaped("4x wayfarer:chiseled_silver", [" N ", "NSN", " N "], {
    S: "wayfarer:silver_ingot",
    N: "wayfarer:silver_nugget"
  });
  event.shaped("4x wayfarer:silver_tiles", ["SS", "SS"], {
    S: "wayfarer:chiseled_silver",
  });
  event.shaped("4x wayfarer:silver_bricks", ["SS", "SS"], {
    S: "wayfarer:silver_tiles",
  });

  global.removeIds(event, [
    "chain",
    "create:crafting/appliances/chain_from_zinc",
    "caverns_and_chasms:golden_chain",
    "caverns_and_chasms:tin_chain",
    "caverns_and_chasms:silver_chain",
    "caverns_and_chasms:copper_chain",
  ]);
  event.shaped("chain", [" N ", "N N", " N "], {
    N: nugget,
  });
  [
    ["copper_chain", "wayfarer:copper_nugget"],
    ["golden_chain", "gold_nugget"],
    ["tin_chain", "wayfarer:tin_nugget"],
    ["silver_chain", "wayfarer:silver_nugget"],
  ].forEach((pair) => {
    event.shaped(`3x caverns_and_chasms:${pair[0]}`, [" C ", "NCN", " C "], {
      C: "chain",
      N: pair[1],
    });
  });

  [
    ["iron_bars", "iron_nugget"],
    ["blockbox:copper_bars", "wayfarer:copper_nugget"],
    ["blockbox:golden_bars", "gold_nugget"],
    ["caverns_and_chasms:silver_bars", "wayfarer:silver_nugget"],
    ["caverns_and_chasms:tin_bars", "wayfarer:tin_nugget"],
    ["wayfarer:lead_bars", "wayfarer:lead_nugget"],
  ].forEach((pair) => {
    global.reshaped(event, `2x ${pair[0]}`, ["CCC", "CCC"], {
      C: pair[1],
    });
  });

  global.swapInput(event, "iron_door", "iron_ingot", "wayfarer:steel_ingot");
  global.swapInput(event, "blockbox:iron_plate_door", "blockbox:iron_plate", "iron_ingot");
  global.reshaped(event, "10x blockbox:iron_plate", ["CC", "CC"], {
    C: "iron_ingot",
  });

  [
    ["iron_trapdoor", "wayfarer:steel_ingot"],
    ["copper_trapdoor", "create:copper_sheet"],
    ["blockbox:iron_plate_trapdoor", "create:iron_sheet"],
    ["blockbox:golden_trapdoor", "create:golden_sheet"],
  ].forEach((pair) => {
    global.reshaped(event, `6x ${pair[0]}`, ["CCC", "CCC"], {
      C: pair[1],
    });
  });
});

ServerEvents.tags("block", (event) => {
  event.add("connectiblechains:chain_connectible", [
    "blockbox:golden_bars",
    "caverns_and_chasms:tin_bars",
    "caverns_and_chasms:silver_bars",
  ]);
  ["", "exposed_", "weathered_", "oxidized_", "waxed_", "waxed_exposed_", "waxed_weathered_", "waxed_oxidized_"].forEach((stage) => {
    event.add("connectiblechains:chain_connectible", [
      `blockbox:${stage}copper_bars`,
      `caverns_and_chasms:${stage}floodlight`,
    ]);
  });
});
