ServerEvents.recipes((event) => {
  const tools = "wayfarer:scribing_tools";

  event.shapeless(tools, ["glass_bottle", "feather", "5x ink_sac"]);

  global.removeIds(event, [
    "writable_book",
    "map",
    "cartography_table",
    "farmersdelight:hanging_canvas_sign",
    "farmersdelight:canvas_sign",
    "supplementaries:doormat_2",
    "create:crafting/appliances/name_tag",
    "create:crafting/appliances/clipboard",
    "brewinandchewin:label",
    "passager:letter",
    "passager:logbook",
  ]);

  event.shapeless("writable_book", [tools, "book"]);
  event.shapeless("passager:letter", [tools, "paper"]);
  event.shapeless("passager:letter", [tools, "passager:letter"]);
  // event.shapeless("passager:logbook", [tools, "book", "#signs"]);

  event.shaped("wayfarer:scribing_table", ["CS", "PP", "PP"], {
    S: tools,
    C: "paper",
    P: "#planks",
  });

  event.shaped("name_tag", [" S ", "CXC", "CCC"], {
    X: tools,
    S: "string",
    C: "farmersdelight:tree_bark",
  });

  event.shaped("supplementaries:doormat", [" S ", "HHH"], {
    S: tools,
    H: "rabbit_hide",
  });

  event.shaped("create:clipboard", [" T ", "PSP", "LLL"], {
    S: tools,
    L: "#planks",
    P: "paper",
    T: "wayfarer:tin_ingot",
  });

  event.shaped("3x farmersdelight:canvas_sign", ["AA", "XS"], {
    X: tools,
    S: "stick",
    A: "farmersdelight:canvas",
  });
  event.shaped("3x farmersdelight:hanging_canvas_sign", ["XC", "AA"], {
    X: tools,
    C: "chain",
    A: "farmersdelight:canvas",
  });

  event.shaped("cartography_table", ["MS", "PP", "PP"], {
    S: tools,
    M: "map",
    P: "#planks",
  });

  event.shaped("map", [" P ", "PSP", " P "], {
    S: tools,
    P: "paper",
  });

  event.shapeless("4x brewinandchewin:label", [tools, "4x paper"]);
});
