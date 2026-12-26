ServerEvents.recipes((event) => {
  const straw = "farmersdelight:straw";

  global.removeIds(event, [
    "supplementaries:strings",
    "farmersdelight:canvas",
    "farmersdelight:canvas_from_canvas_rug",
    "farmersdelight:scaffolding_from_canvas",
    "supplementaries:sack_3",
    "nirvana:leather_from_hemp",
  ]);

  event.shapeless("farmersdelight:canvas", [straw, straw]);
  global.reshaped(event, "3x farmersdelight:rope", ["S", "S", "S"], {
    S: straw,
  });

  global.swapInput(event, "nomansland:building/thatch", "wheat", straw);
  global.swapInput(event, "supplementaries:sack", "supplementaries:flax", "farmersdelight:canvas");

  global.cutting(event, "supplementaries:flax", "c:tools/knife", [
    { id: straw },
    { id: straw, chance: 0.5 },
    { id: "string", chance: 0.5 },
  ]);

  event.remove({ id: "nirvana:hemp_cloth" });
  ["supplementaries:flax", "nirvana:hemp"].forEach((fiber) => {
    event.shaped("nirvana:hemp_cloth", [" F ", "FSF", " F "], {
      F: fiber,
      S: "stick",
    });
  });

  event.shaped("incubation:twig_nest", ["S S", "SBS"], {
    S: straw,
    B: "farmersdelight:straw_bale",
  });
  global.reshaped(event, "incubation:hay_nest", ["S S", "SBS"], {
    S: "wheat",
    B: "hay_block",
  });

  // global.reshaped(event, "chalk:chalk_box", [" R ", "CHC", " C "], {
  //   R: "farmersdelight:rope",
  //   C: "farmersdelight:canvas",
  //   H: "chalk:chalk",
  // });
});
