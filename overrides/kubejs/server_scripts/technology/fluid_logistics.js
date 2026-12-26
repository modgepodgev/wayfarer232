ServerEvents.recipes((event) => {
  event.shaped("6x wayfarer:fluid_pipe", [" L ", "L L", " L "], {
    L: "wayfarer:hermetic_plating",
  });

  event.shaped("wayfarer:fluid_barrel", ["PPP", "IWI", "PPP"], {
    W: "wayfarer:wax",
    P: "create:andesite_casing",
    I: "create:iron_sheet",
  });

  event.shaped("wayfarer:fluid_gauge", [" I ", "IPI", " I "], {
    I: "wayfarer:hermetic_plating",
    P: "paper",
  });
});

ServerEvents.tags("fluid", (event) => {
  event.add("wayfarer:barrel_blacklisted_fluids", ["lava", "flowing_lava", "#c:lava"]
    .concat(["bronze", "copper", "gold", "iron", "silver", "steel", "tin", "lead"].map((metal) => `wayfarer:molten_${metal}`)));
});
