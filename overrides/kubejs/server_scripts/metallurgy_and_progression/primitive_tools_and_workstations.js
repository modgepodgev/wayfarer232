ServerEvents.recipes((event) => {
  event.shaped("wayfarer:flint_shovel", global.toolPatterns.shovel, {
    C: "flint",
    S: "stick",
  });
  event.shaped("wayfarer:flint_axe", global.toolPatterns.axe, {
    C: "flint",
    S: "stick",
  });
  event.shaped("wayfarer:bone_pick", global.toolPatterns.pickaxe, {
    C: "bone",
    S: "stick",
  });
  event.shaped("wayfarer:firestarter", ["  S", " SS", "S B"], {
    B: "farmersdelight:straw_bale",
    S: "stick",
  });

  global.reshaped(event, "campfire", [" S ", "SBS", "CCC"], {
    C: "#logs_that_burn",
    S: "stick",
    B: "farmersdelight:straw_bale",
  });
  global.reshaped(event, "soul_campfire", [" S ", "SBS", "CCC"], {
    C: "#logs_that_burn",
    S: "wayfarer:bone_ash",
    B: "farmersdelight:straw_bale",
  });

  global.reshaped(event, "furnace", ["CCC", "CFC", "CCC"], {
    C: "#stone_tool_materials",
    F: "#coals",
  });

  global.reshaped(event, "shieldexp:wooden_shield", ["SLS", "LLL", "SLS"], {
    S: "farmersdelight:rope",
    L: "#planks",
  });

  event.shaped("wayfarer:primitive_anvil", ["MMM", "MMM", "DDD"], {
    M: "supplementaries:slidy_block",
    D: "wayfarer:bronze_ingot",
  });

  event.shaped("wayfarer:millstone", ["MSM", "MIM", "MPM"], {
    M: "supplementaries:slidy_block",
    I: "iron_ingot",
    S: "create:shaft",
    P: "#planks",
  });

  ["helmet", "chestplate", "leggings"].forEach((piece) => {
    event.shaped(`wayfarer:raw_hide_${piece}`, global.plainArmorPatterns[piece], {
      C: "rabbit_hide",
    });
  });
});

LootJS.lootTables((event) => {
  ["blocks/campfire", "blocks/soul_campfire"].forEach((table) => {
    event.getLootTable(table).firstPool().modifyItemEntry((itemEntry) => {
      if (itemEntry.item.id === "minecraft:charcoal") {
        itemEntry.setItem("supplementaries:ash");
      }

      return itemEntry;
    });
  });
});
