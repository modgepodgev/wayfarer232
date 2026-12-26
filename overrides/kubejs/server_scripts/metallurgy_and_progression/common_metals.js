ServerEvents.recipes((event) => {
  global.swapInput(event, ["supplementaries:cage", "bucket", "supplementaries:wind_vane"], "iron_ingot", "#wayfarer:generic_metal_ingot");

  global.removeIds(event, [
    "caverns_and_chasms:copper_ingot_from_nuggets",
    "create:crafting/materials/copper_ingot",
    "create:crafting/materials/copper_nugget",
    "caverns_and_chasms:copper_nugget",
  ]);

  event.shapeless("9x wayfarer:copper_nugget", ["copper_ingot"]).id("wayfarer:copper_nugget");
  event.shapeless("copper_ingot", ["9x wayfarer:copper_nugget"]).id("wayfarer:copper_ingot_from_nuggets");
});

ServerEvents.tags("item", (event) => {

  event.add("wayfarer:generic_metal_nugget", ["iron_nugget", "wayfarer:lead_nugget", "wayfarer:tin_nugget"]);
  event.add("wayfarer:generic_metal_ingot", ["iron_ingot", "wayfarer:lead_ingot", "wayfarer:tin_ingot"]);
});
