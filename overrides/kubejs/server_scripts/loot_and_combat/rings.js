ServerEvents.recipes((event) => {
  const ring = (output, gem, band) => {
    event.shaped(output, [" Y ", "X X", " X "], { Y: gem, X: band });
  };

  ring("wayfarer:sunlight_ring", "emerald", "gold_ingot");
  ring("wayfarer:moonlight_ring", "diamond", "wayfarer:silver_ingot");
  ring("wayfarer:magnet_ring", "wayfarer:magnetite", "wayfarer:titanium_ingot");

  event.shaped("wayfarer:thorn_ring", ["YXY", "X X", "YXY"], {
    Y: "wayfarer:silver_briar",
    X: "wayfarer:silver_ingot",
  });

  event.shaped("wayfarer:ring_of_torment", [" X ", "X X", " X "], {
    X: "wayfarer:chthonic_calculus",
  });
});
