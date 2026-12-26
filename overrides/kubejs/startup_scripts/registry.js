Platform.mods.kubejs.name = "Wayfarer";

StartupEvents.registry('fluid', event => {
  event.create("wayfarer:cloudy_solution", "thin").tint(0x96796e).displayName('Cloudy Solution')
    .noBucket()
    .noBlock();
})
