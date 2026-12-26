ServerEvents.recipes((event) => {
  global.removeIds(event, [
    "nomansland:light_gray_dye_from_white_tulip",
    "white_dye_from_lily_of_the_valley",
    "nomansland:white_dye_from_starflower",
    "upgrade_aquatic:white_dye_from_white_searocket",
    "nomansland:white_dye_from_flowerbed",
    "white_dye",
    "light_gray_dye_from_azure_bluet",
    "light_gray_dye_from_oxeye_daisy",
    "nomansland:light_gray_dye_from_wild_mint",
    "black_dye_from_wither_rose",
    "abundant_atmosphere:black_dye_from_umbra_bushbuds",
    "black_dye",
    "nomansland:brown_dye_from_pickleweed",
    "brown_dye",
    "red_dye_from_poppy",
    "red_dye_from_tulip",
    "nomansland:red_dye_from_lupine",
    "nomansland:red_dye_from_flowerbed",
    "nomansland:red_dye_from_rafflesia",
    "nomansland:red_dye_from_rose_vines",
    "nomansland:red_dye_from_water_mosaic",
    "snowyspirit:red_dye_from_ginger_flower",
    "red_dye_from_beetroot",
    "orange_dye_from_orange_tulip",
    "orange_dye_from_torchflower",
    "yellow_dye_from_dandelion",
    "nomansland:yellow_dye_from_lupine",
    "caverns_and_chasms:yellow_dye_from_false_hope",
    "abundant_atmosphere:yellow_dye_from_saffron_bushbuds",
    "nomansland:yellow_dye_from_flowerbed",
    "yellow_dye_from_sunflower",
    "caverns_and_chasms:green_dye_from_moschatel",
    "nomansland:green_dye_from_clovers",
    "nomansland:light_blue_dye_from_blue_orchid",
    "cyan_dye_from_pitcher_plant",
    "upgrade_aquatic:cyan_dye_from_pickerelweed",
    "nomansland:light_blue_dye_from_lupine",
    "blue_dye_from_cornflower",
    "nomansland:blue_dye_from_aconite",
    "blue_dye",
    "nomansland:purple_dye_from_thistle",
    "nomansland:light_blue_dye_from_flowerbed",
    "abundant_atmosphere:purple_dye_from_midnight_lily",
    "magenta_dye_from_allium",
    "nomansland:magenta_dye_from_autumn_crocus",
    "nomansland:magenta_dye_from_flowerbed",
    "magenta_dye_from_lilac",
    "pink_dye_from_pink_tulip",
    "nomansland:pink_dye_from_lupine",
    "upgrade_aquatic:pink_dye_from_pink_searocket",
    "abundant_atmosphere:pink_dye_from_cherry_bushbuds",
    "pink_dye_from_pink_petals",
    "pink_dye_from_peony",
  ]);

  global.removeIds(event, [
    "dandelion",
    "poppy",
    "blue_orchid",
    "allium",
    "azure_bluet",
    "red_tulip",
    "orange_tulip",
    "white_tulip",
    "pink_tulip",
    "oxeye_daisy",
    "cornflower",
    "lily_of_the_valley",
    "torchflower",
    "wither_rose",
    "ink_sac",
  ].map((input) => `farmersdelight:cutting/${input}`).concat([
    "saffron_bushbuds",
    "cherry_bushbuds",
    "umbra_bushbuds",
    "midnight_lily",
  ].map((input) => `abundant_atmosphere:integration/farmersdelight/cutting/${input}`)).concat([
    "aconite",
    "starflower",
    "thistle",
    "blue_lupine",
    "red_lupine",
    "yellow_lupine",
    "pink_lupine",
    "autumn_crocus",
    "wild_mint",
    "pickleweed",
    "rafflesia",
  ].map((input) => `nomansland:cutting/${input}`)));

  const sources = {
    // White Dye
    white: ["white_tulip", "lily_of_the_valley", "nomansland:starflower", "upgrade_aquatic:white_searocket", "nomansland:white_flowerbed", "bone_meal"],

    // Light Gray Dye
    light_gray: ["azure_bluet", "oxeye_daisy", "nomansland:wild_mint"],

    // Black Dye
    black: ["wither_rose", ["abundant_atmosphere:umbra_bushbuds", 2], "ink_sac"],

    // Brown Dye
    brown: ["nomansland:pickleweed", "cocoa_beans"],

    // Red Dye
    red: ["poppy", "red_tulip", "nomansland:red_lupine", "nomansland:red_flowerbed", "nomansland:rafflesia", "nomansland:rose_vines", "nomansland:water_mosaic"],
    //global.grinding(event, "beetroot", "red_dye", 1, 0.0, 0);

    // Orange Dye
    orange: ["orange_tulip", "torchflower"],

    // Yellow Dye
    yellow: ["dandelion", "nomansland:yellow_lupine", "caverns_and_chasms:false_hope", ["abundant_atmosphere:saffron_bushbuds", 2], "nomansland:yellow_flowerbed", ["sunflower", 2]],

    // Green Dye
    green: ["caverns_and_chasms:moschatel", "nomansland:clover_patch"],

    // Cyan Dye
    cyan: ["blue_orchid", ["pitcher_plant", 2], "upgrade_aquatic:pickerelweed"],

    // Light Blue Dye
    light_blue: ["nomansland:blue_lupine", "nomansland:blue_flowerbed"],

    // Blue Dye
    blue: ["cornflower", "nomansland:aconite", "lapis_lazuli"],

    // Purple Dye
    purple: ["nomansland:thistle", "nomansland:lavender_bush", "abundant_atmosphere:midnight_lily"],

    // Magenta Dye
    magenta: ["allium", "nomansland:autumn_crocus", "nomansland:violet_flowerbed", ["lilac", 2]],

    // Pink Dye
    pink: ["pink_tulip", "nomansland:pink_lupine", "upgrade_aquatic:pink_searocket", ["abundant_atmosphere:cherry_bushbuds", 2], "pink_petals", ["peony", 2]],
  };

  Object.keys(sources).forEach((dye) => {
    sources[dye].forEach((source) => {
      const input = Array.isArray(source) ? source[0] : source;
      const count = Array.isArray(source) ? source[1] : 1;
      global.grinding(event, input, `${dye}_dye`, count+1, 0.5, 1);
      event.shapeless(`${dye}_dye`, input)
    });
  });
});
