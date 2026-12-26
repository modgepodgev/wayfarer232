ServerEvents.recipes((event) => {
  global.swapInput(event, "brewinandchewin:tankard", "iron_nugget", "#wayfarer:generic_metal_nugget");

  event.shaped("farmersdelight:cooking_pot", ["BSB", "IWI", "III"], {
    I: "iron_ingot",
    B: "brick",
    W: "water_bucket",
    S: "wayfarer:spoon",
  });

  event.shaped("wayfarer:spoon", ["W", "P", "S"], {
    P: "#planks",
    W: "wayfarer:wax",
    S: "stick",
  });

  global.reshaped(event, "brewinandchewin:ice_crate", ["PMP", "MCM", "PMP"], {
    P: "#planks",
    C: "wind_charge",
    M: "packed_ice",
  });
  global.reshaped(event, "brewinandchewin:heating_cask", ["PMP", "MCM", "PMP"], {
    P: "#planks",
    C: "fire_charge",
    M: "magma_block",
  });
  global.reshaped(event, "brewinandchewin:coaster", ["SCS"], {
    C: "farmersdelight:canvas",
    S: "stick",
  }, "brewinandchewin:item_coaster");

  event.remove({ id: "sugar_from_sugar_cane" });
  global.cutting(event, "sugar_cane", "c:tools/knife", [
    { id: "sugar" },
  ]);

  event.remove({ id: "brewinandchewin:fermenting/glittering_grenadine_from_water" });
  global.fermenting(event, [
    "glow_berries",
    "glowstone_dust",
    "sugar",
    "glow_berries",
  ], { amount: 1000, id: "brewinandchewin:glittering_grenadine" }, {
    experience: 1.0,
    baseFluid: "#c:water",
    temperature: 2,
  });
});

ServerEvents.tags("item", (event) => {
  event.add("supplementaries:jar_cookies", [
    "#c:foods/candy",
    "#snowyspirit:gumdrops",
    "brewinandchewin:cocoa_fudge",
    "brewinandchewin:maple_fudge",
    "abundant_atmosphere:squashberry_cookie",
  ]);
});
