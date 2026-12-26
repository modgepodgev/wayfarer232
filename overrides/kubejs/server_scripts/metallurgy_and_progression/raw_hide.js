ServerEvents.recipes((event) => {
  event.shaped("4x leather", [" H ", "HWH", " H "], {
    H: "rabbit_hide",
    W: "wayfarer:wax",
  });

  global.swapInput(event, "nomansland:building/straw_bed", "leather", "rabbit_hide");
});

LootJS.modifiers((event) => {
  event
    .addEntityModifier(["nomansland:deer", "polar_bear", "horse", "mule", "donkey", "hoglin", "llama", "trader_llama", "wolf"])
    .randomChance(0.5)
    .addLoot("rabbit_hide")
    .setCount([1, 2]);

  event
    .addEntityModifier(["fox", "panda"])
    .randomChance(0.2)
    .addLoot("rabbit_hide");

  event
    .addEntityModifier(["cow", "camel"])
    .addLoot("rabbit_hide")
    .setCount([1, 4]);

  event
    .addEntityModifier(["cow", "horse", "mule", "donkey", "mooshroom", "llama", "trader_llama"])
    .removeLoot("leather");
});
