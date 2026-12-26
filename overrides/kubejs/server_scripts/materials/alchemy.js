ServerEvents.recipes((event) => {
  global.cooking(event, [
    "wayfarer:lifegem",
    "wayfarer:bone_ash",
    "wayfarer:bone_ash",
    "raw_gold",
    "raw_gold",
    "raw_gold",
  ], "wayfarer:heart_crystal", 1000, 0.3);

  global.cooking(event, [
    "nomansland:orpiment",
    "wayfarer:mercury_droplet",
    "nomansland:sulfur",
    "ghast_tear",
  ], { id: "nomansland:aqua_regia", count: 4 }, 500, 0.3, "glass_bottle");

  global.reshapeless(event, "ender_eye", ["ender_pearl", "blaze_powder", "wayfarer:mercury_droplet"]);

  global.fermenting(event, [
    "wayfarer:bone_ash",
    "abundant_atmosphere:puffball_spores",
    "abundant_atmosphere:puffball_spores",
    null,
  ], { amount: 1000, id: "wayfarer:cloudy_solution" }, {
    experience: 1,
    baseFluid: "#c:water",
  });
  global.kegPouring(event, "wayfarer:cloudy_solution", 250, "dragon_breath", 1);

  event.remove({ id: "fermented_spider_eye" });
  global.fermenting(event, [
    "spider_eye",
    "sugar",
    "brown_mushroom",
  ], { count: 1, id: "fermented_spider_eye" }, {
    experience: 1.0,
    fermentingtime: 9600,
    temperature: 4,
  });
});
