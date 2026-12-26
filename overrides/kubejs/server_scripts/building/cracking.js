ServerEvents.recipes((event) => {
  const cracked = [];

  event.forEachRecipe({ type: "minecraft:smelting" }, (recipe) => {
    const result = recipe.originalRecipeResult;
    if (!String(result.id).includes("cracked") || !result.block) return;

    cracked.push({ ingredient: JSON.parse(String(recipe.json.get("ingredient"))), id: String(result.id) });
  });

  cracked.forEach((entry) => {
    event.custom({
      type: "minecraft:crafting_shapeless",
      ingredients: [entry.ingredient, { tag: "c:tools/hammers" }],
      result: { id: entry.id, count: 1 },
    });
  });
});
