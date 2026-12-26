ServerEvents.recipes((event) => {
  global.swapInput(event, "supplementaries:fine_wood", "honeycomb", "wayfarer:wax");
  global.swapInput(event, "supplementaries:wicker_fence", "sugar_cane", "farmersdelight:canvas");
  global.swapInput(event, "supplementaries:awnings/awning", "supplementaries:flax", "farmersdelight:canvas");
  global.swapInput(event, "tinted_glass", "amethyst_shard", "quartz");

  global.reshaped(event, "3x nirvana:hemp_burlap", ["SS", "SS"], {
    S: "nirvana:hemp_cloth",
  });

  global.reshaped(event, "wayfarer:bookshelf", ["PPP", " A ", "PPP"], {
    P: "#minecraft:planks",
    A: "paper",
  }, "minecraft:chiseled_bookshelf");

  // event.shaped("wayfarer:gold_claw", ["N N", " N ", " N "], {
  //   N: "gold_nugget",
  // });

  [["hemp_burlap", "burlap_carpet"], ["woven_burlap", "woven_burlap_carpet"]].forEach(([burlap, carpet]) => {
    event.shaped(`3x wayfarer:${carpet}`, ["BB"], {
      B: `nirvana:${burlap}`,
    });
    global.dyes.forEach((dye) => {
      event.shaped(`3x wayfarer:${dye}_${carpet}`, ["BB"], {
        B: `nirvana:${dye}_${burlap}`,
      });
      event.shaped(`8x wayfarer:${dye}_${carpet}`, ["CCC", "CDC", "CCC"], {
        C: [`wayfarer:${carpet}`].concat(global.dyes.filter((other) => other !== dye).map((other) => `wayfarer:${other}_${carpet}`)),
        D: `#c:dyes/${dye}`,
      });
    });
  });

  global.dyes.forEach((dye) => {
    global.reshaped(event, `create:${dye}_seat`, ["WW", "PP"], {
      W: `${dye}_wool`,
      P: "#planks",
    }, `create:crafting/kinetics/${dye}_seat`);

    event.shaped(`3x wayfarer:${dye}_cushion`, ["WWW", "FFF", "FFF"], {
      W: `${dye}_wool`,
      F: "feather",
    });
  });

  event.shaped("bell", [" S ", "BBB", "BNB"], {
    S: "stick",
    B: "gold_ingot",
    N: "gold_nugget",
  });

  global.reshaped(event, "create:desk_bell", ["GBG", "GSG", " P "], {
    S: "stick",
    P: "#planks",
    B: "stone_button",
    G: "gold_ingot",
  }, "create:crafting/logistics/desk_bell");

  global.reshapeless(event, "glow_item_frame", ["item_frame", "glowstone_dust"]);

  global.reshaped(event, "mannequins:mannequin", [" H ", "SAS", " S "], {
    S: "stick",
    H: "supplementaries:hat_stand",
    A: "armor_stand",
  });
  global.reshaped(event, "mannequins:statue", [" H ", "SAS", " S "], {
    S: "stone",
    H: "nomansland:polished_stone",
    A: "supplementaries:statue",
  });
  global.reshaped(event, "supplementaries:statue", ["S", "S", "A"], {
    S: "stone",
    A: "smooth_stone",
  });

  global.reshaped(event, "6x supplementaries:confetti_popper", ["DDD", "PGP", " P "], {
    D: "#c:dyes",
    P: "paper",
    G: "gunpowder",
  });
});
