ServerEvents.tags("item", (event) => {
  event.add("wayfarer:silver_tools", ["sword", "axe", "pickaxe", "shovel", "mallet", "knife"].map((tool) => `wayfarer:silver_${tool}`));
});
