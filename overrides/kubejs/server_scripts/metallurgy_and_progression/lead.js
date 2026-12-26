ServerEvents.recipes((event) => {
  const lead = "wayfarer:lead_ingot";

  global.compress(event, "wayfarer:lead_nugget", lead);
  global.compress(event, lead, "wayfarer:lead_block");
  global.compress(event, "wayfarer:raw_lead", "wayfarer:raw_lead_block");

  event.shaped("wayfarer:wrench", ["LL", "R ", "S "], {
    L: lead,
    R: "wayfarer:rubber",
    S: "stick",
  });

  event.shaped("wayfarer:sledgehammer", ["MLM", " T ", " S "], {
    L: "wayfarer:lead_block",
    T: "wayfarer:steel_ingot",
    S: "stick",
    M: "supplementaries:slidy_block",
  });

  event.shaped("wayfarer:item_gauge", [" I ", "IPI", " I "], {
    I: lead,
    P: "paper",
  });

  global.reshaped(event, "caverns_and_chasms:packing_container", ["LSL", "LHL", "LLL"], {
    L: lead,
    S: "string",
    H: "leather",
  });

  global.reshaped(event, "hopper", ["L L", " L "], {
    L: lead,
  });

  global.reshaped(event, "create:basin", ["L L", "L L", "LLL"], {
    L: lead,
  }, "create:crafting/kinetics/basin");

  event.shaped("6x wayfarer:item_pipe", [" L ", "L L", " L "], {
    L: lead,
  });

     event.shaped("wayfarer:sanity_meter", [" S ", "IRI", " I "], {
    I: "wayfarer:lead_ingot",
    R: "redstone",
    S: "wayfarer:mercury_droplet",
  });

  global.reshaped(event, "2x create:chute", ["L L", "L L"], {
    L: lead,
  }, "create:crafting/kinetics/chute");

  global.reshaped(event, "3x create:item_vault", ["LLL", "P P", "LLL"], {
    L: lead,
    P: "create:iron_sheet",
  }, "create:crafting/kinetics/item_vault");

  global.reshaped(event, "create:item_hatch", ["LTL"], {
    L: lead,
    T: "blocksabound:hatch",
  }, "create:crafting/logistics/item_hatch");

  global.removeIds(event, [
    "create:crafting/materials/andesite_alloy",
    "create:crafting/materials/andesite_alloy_from_zinc",
  ]);

  global.reshaped(event, "3x supplementaries:cannonball", [" I ", "IGI", " I "], {
    G: "gunpowder",
    I: lead,
  });

  event.remove({ id: "supplementaries:cannon_2" });
  global.swapInput(event, "supplementaries:cannon", "iron_ingot", lead);

  event.shaped("2x wayfarer:lead_gate", ["NLN", "NLN"], {
    N: "wayfarer:lead_nugget",
    L: lead,
  });

  event.shaped("3x wayfarer:lead_bars_sliding_door", ["BB", "BB", "BB"], {
    B: "wayfarer:lead_bars",
  });
});

ServerEvents.tags("block", (event) => {
  event.remove("needs_iron_tool", ["wayfarer:lead_ore", "wayfarer:deepslate_lead_ore"]);
});
