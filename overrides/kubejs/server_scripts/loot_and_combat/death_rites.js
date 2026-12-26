ServerEvents.recipes((event) => {
  global.reshaped(event, "recovery_compass", [" D ", "MTM", " B "], {
    T: "compass",
    D: "echo_shard",
    B: "wayfarer:bone_ash",
    M: "wayfarer:magnetite",
  });

  global.reshaped(event, "newworld:tombstone", [" B ", "LEL", "DDD"], {
    D: "polished_deepslate",
    B: "newworld:illager_tome",
    E: "echo_shard",
    L: "lapis_lazuli",
  });
});
