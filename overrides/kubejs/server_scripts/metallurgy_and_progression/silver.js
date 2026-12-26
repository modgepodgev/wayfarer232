ServerEvents.recipes((event) => {
  const silver = "wayfarer:silver_ingot";
  const nugget = "wayfarer:silver_nugget";

  global.compress(event, nugget, silver);
  global.compress(event, silver, "wayfarer:silver_block");
  global.compress(event, "wayfarer:raw_silver", "wayfarer:raw_silver_block");

  global.reshaped(event, "supplementaries:goblet", ["N N", " N ", " N "], {
    N: nugget,
  });

  global.reshaped(event, "brewing_stand", [" B ", " B ", "SSS"], {
    B: "blaze_rod",
    S: silver,
  });

  global.reshaped(event, "caverns_and_chasms:unicorn_horn", ["N", "I", "I"], {
    N: nugget,
    I: silver,
  });

  event.shaped("wayfarer:silver_briar", [" N ", "N N", " N "], {
    N: nugget,
  });

  global.reshaped(event, "vista:mirror", ["GQG", "GSG", "GQG"], {
    Q: "wayfarer:mercury_droplet",
    G: "glass",
    S: silver,
  });

  ["sword", "axe", "pickaxe", "shovel", "knife", "mallet"].forEach((tool) => {
    event.shaped(`wayfarer:silver_${tool}`, global.toolPatterns[tool], {
      C: silver,
      S: "stick",
    });
  });

  global.reshaped(event, "shieldexp:netherite_shield", ["SLS", "LLL", "SLS"], {
    S: silver,
    L: "wayfarer:silver_briar",
  });

  ["helmet", "chestplate", "leggings", "boots"].forEach((piece) => {
    event.shaped(`wayfarer:briar_${piece}`, global.armorPatterns[piece], {
      H: `chainmail_${piece}`,
      M: "wayfarer:silver_briar",
    });
  });
});
