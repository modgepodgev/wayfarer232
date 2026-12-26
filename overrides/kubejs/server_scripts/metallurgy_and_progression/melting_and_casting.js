ServerEvents.recipes((event) => {
  const crucible = "wayfarer:crucible_melting";
  const furnace = "wayfarer:blast_furnace_melting";

  [
    ["bronze_from_ingot", crucible, "wayfarer:bronze_ingot", 600, 250],
    ["copper_from_ingot", crucible, "copper_ingot", 600, 250],
    ["copper_from_plate", crucible, "create:copper_sheet", 600, 250],
    ["copper_from_raw", crucible, "raw_copper", 600, 250],
    ["gold_from_ingot", furnace, "gold_ingot", 1600, 250],
    ["gold_from_plate", furnace, "create:golden_sheet", 1600, 250],
    ["gold_from_raw", furnace, "raw_gold", 1600, 250],
    ["hermetic_alloy_from_plating", crucible, "wayfarer:hermetic_plating", 600, 250],
    ["iron_from_ingot", furnace, "iron_ingot", 2400, 250],
    ["iron_from_magnetite", furnace, "wayfarer:magnetite", 2400, 500],
    ["iron_from_plate", furnace, "create:iron_sheet", 2400, 250],
    ["iron_from_raw", furnace, "raw_iron", 2400, 250],
    ["lead_from_ingot", crucible, "wayfarer:lead_ingot", 600, 250],
    ["lead_from_raw_lead", crucible, "wayfarer:raw_lead", 600, 250],
    ["silver_from_ingot", furnace, "wayfarer:silver_ingot", 1600, 250],
    ["silver_from_raw", furnace, "wayfarer:raw_silver", 1600, 250],
    ["tin_from_ingot", crucible, "wayfarer:tin_ingot", 600, 250],
    ["tin_from_raw_tin", crucible, "wayfarer:raw_tin", 600, 250],
    ["titanium_from_ingot", furnace, "wayfarer:titanium_ingot", 1200, 250],
    ["titanium_from_plate", furnace, "wayfarer:titanium_plate", 1200, 250],
    ["titanium_from_raw", furnace, "caverns_and_chasms:raw_tin", 1200, 250],
  ].forEach((recipe) => {
    const fluid = `wayfarer:molten_${recipe[0].split("_from_")[0]}`;
    global.melting(event, `wayfarer:melting/molten_${recipe[0]}`, recipe[1], recipe[2], recipe[3], fluid, recipe[4]);
  });

  [
    ["bronze_ingot", "bronze", 250, "ingot", "wayfarer:bronze_ingot"],
    ["copper_ingot", "copper", 250, "ingot", "copper_ingot"],
    ["copper_plate", "copper", 250, "plate", "create:copper_sheet"],
    ["gold_ingot", "gold", 250, "ingot", "gold_ingot"],
    ["gold_plate", "gold", 250, "plate", "create:golden_sheet"],
    ["hermetic_plating", "hermetic_alloy", 250, "plate", "wayfarer:hermetic_plating"],
    ["iron_ingot", "iron", 250, "ingot", "iron_ingot"],
    ["iron_plate", "iron", 250, "plate", "create:iron_sheet"],
    ["lead_ingot", "lead", 250, "ingot", "wayfarer:lead_ingot"],
    ["silver_ingot", "silver", 250, "ingot", "wayfarer:silver_ingot"],
    ["steel_ingot", "steel", 250, "ingot", "wayfarer:steel_ingot"],
    ["tin_ingot", "tin", 250, "ingot", "wayfarer:tin_ingot"],
    ["titanium_ingot", "titanium", 250, "ingot", "wayfarer:titanium_ingot"],
    ["titanium_plate", "titanium", 500, "plate", "wayfarer:titanium_plate"],
  ].forEach((recipe) => {
    global.casting(event, `wayfarer:casting/${recipe[0]}`, `wayfarer:molten_${recipe[1]}`, recipe[2], `wayfarer:${recipe[3]}_mould`, recipe[4]);
  });

  const blastAlloy = (id, ingredients, duration, result) => {
    const recipe = {
      type: "wayfarer:blast_furnace_alloying",
      ingredients: ingredients,
      duration: duration,
    };
    if (result.fluid) {
      recipe.result = { id: result.fluid, amount: result.amount };
    } else {
      recipe.item_result = { count: 1, id: result.item };
    }
    event.custom(recipe).id(`wayfarer:alloying/${id}`);
  };

  event.custom({
    type: "wayfarer:crucible_alloying",
    ingredients: [
      { id: "wayfarer:molten_copper", amount: 250 },
      { id: "wayfarer:molten_tin", amount: 250 },
    ],
    duration: 800,
    result: { id: "wayfarer:molten_bronze", amount: 250 },
  }).id("wayfarer:alloying/bronze");

  blastAlloy("coke_coal", [
    { item: "coal" },
    { item: "coal" },
    { item: "blaze_powder" },
    { item: "blaze_powder" },
    { item: "supplementaries:ash" },
  ], 800, { item: "wayfarer:coke_coal" });

  blastAlloy("hermetic_alloy", [
    { item: "wayfarer:grume" },
    { id: "wayfarer:molten_iron", amount: 250 },
  ], 200, { fluid: "wayfarer:molten_hermetic_alloy", amount: 250 });

  blastAlloy("leaden_alloy", [
    { id: "wayfarer:molten_iron", amount: 125 },
    { id: "wayfarer:molten_lead", amount: 125 },
  ], 200, { item: "create:andesite_alloy" });

  blastAlloy("steel", [
    { item: "raw_iron" },
    { item: "raw_iron" },
    { item: "wayfarer:coke_coal" },
    { item: "wayfarer:coke_coal" },
    { item: "wayfarer:coke_coal" },
  ], 800, { fluid: "wayfarer:molten_steel", amount: 250 });
});
