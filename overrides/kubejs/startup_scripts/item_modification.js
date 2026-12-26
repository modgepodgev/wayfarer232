ItemEvents.modification((event) => {
  event.modify("minecraft:potion", (item) => {
    item.setMaxStackSize(8);
    item.setCraftingRemainder("minecraft:glass_bottle");
  });
  event.modify("minecraft:lingering_potion", (item) => {
    item.setMaxStackSize(8);
    item.setCraftingRemainder("minecraft:glass_bottle");
  });
  event.modify("minecraft:splash_potion", (item) => {
    item.setMaxStackSize(8);
    item.setCraftingRemainder("minecraft:glass_bottle");
  });
  event.modify("nomansland:mashed_potatoes_with_mushrooms", (item) => {
    item.setMaxStackSize(16);
  });
  event.modify("incubation:scrambled_eggs", (item) => {
    item.setMaxStackSize(16);
  });
  event.modify("nirvana:herbal_salve", (item) => {
    item.setMaxStackSize(16);
  });
  event.modify("minecraft:suspicious_stew", (item) => {
    item.setMaxStackSize(16);
  });
  event.modify("berry_good:glowgurt", (item) => {
    item.setMaxStackSize(16);
  });
});
