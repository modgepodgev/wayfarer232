LootJS.lootTables(event => {
//remove unnecessary injections
    event.clearLootTables(/.*chests\/fd.*/)
    event.getLootTable("nomansland:chests/hardtack_addition").clear()
    event.getLootTable("nomansland:chests/warding_effigy_addition").clear()
    event.getLootTable("nomansland:chests/warding_effigy_extra_addition").clear()
    event.getLootTable("nomansland:archaeology/alchemist_maps").clear()
    event.clearLootTables(/brewinandchewin:chests.*/)
    event.clearLootTables(/chalk:chests.*/)

//custom conditions
    const deepDarkSculk = LootCondition.matchAllOf(
        LootCondition.randomChance(0.5),
        LootCondition.matchBiome("minecraft:deep_dark")
    )

    const strongholdEggs = LootCondition.matchAllOf(
        LootCondition.randomChance(0.4),
        LootCondition.matchStructure("minecraft:stronghold")
    )

//junk
    event.create("wayfarer:cobweb_alt")
        .createPool(pool => {
            pool.addEntry(
                LootEntry.alternative(
                    LootEntry.of("minecraft:sculk").when(c => c.addCondition(deepDarkSculk)).setCount([4, 8]),
                    LootEntry.of("minecraft:sculk_vein").when(c => c.matchStructure("minecraft:ancient_city")).setCount([4, 8]),
                    LootEntry.of("wayfarer:silverfish_eggs").when(c => c.addCondition(strongholdEggs)).setCount([1, 3]),
                    LootEntry.of("minecraft:cobweb").setCount([2, 4])
                )
            )
        })

//food
    event.create("wayfarer:basic_food")
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:rotten_flesh").withWeight(20).setCount([2, 6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:bone").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:red_mushroom").withWeight(10).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:poisonous_potato").withWeight(5).setCount([2, 3])
            )
            pool.addEntry(
                LootEntry.of("nomansland:raw_grub").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:glass_bottle").withWeight(5).setCount([2, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:bowl").withWeight(10).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.reference("wayfarer:cobweb_alt").withWeight(10)
            )
            pool.rolls([2, 4])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:brown_mushroom").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("nomansland:field_mushroom").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("nomansland:trail_mix").withWeight(10).setCount([2, 6])
            )
            pool.addEntry(
                LootEntry.of("nomansland:hardtack").withWeight(5).setCount([1, 3])
            )
            pool.rolls([1, 2])
        })

    event.create("wayfarer:medium_food")
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:rotten_flesh").withWeight(15).setCount([2, 6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:bone").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:red_mushroom").withWeight(10).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:poisonous_potato").withWeight(5).setCount([2, 3])
            )
            pool.addEntry(
                LootEntry.of("nomansland:raw_grub").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:glass_bottle").withWeight(10).setCount([2, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:bowl").withWeight(15).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:spoon").withWeight(1)
            )
            pool.addEntry(
                LootEntry.reference("wayfarer:cobweb_alt").withWeight(10)
            )
            pool.rolls([2, 3])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:brown_mushroom").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("nomansland:field_mushroom").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("nomansland:hardtack").withWeight(25).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("nomansland:trail_mix").withWeight(15).setCount([2, 6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potato").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:baked_potato").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("create:wheat_flour").withWeight(15).setCount([3, 5])
            )
            pool.addEntry(
                LootEntry.of("brewinandchewin:old_wine").withWeight(2).jsonFunction({
                    function: "brewinandchewin:randomise_old_wine"})
            )
            pool.rolls([2, 4])
        })

    event.create("wayfarer:high_food")
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:rotten_flesh").withWeight(5).setCount([3, 5])
            )
            pool.addEntry(
                LootEntry.of("minecraft:bone").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:red_mushroom").withWeight(10).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:poisonous_potato").withWeight(10).setCount([2, 3])
            )
            pool.addEntry(
                LootEntry.of("nomansland:raw_grub").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:glass_bottle").withWeight(10).setCount([2, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:bowl").withWeight(10).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:spoon").withWeight(1)
            )
            pool.addEntry(
                LootEntry.reference("wayfarer:cobweb_alt").withWeight(10)
            )
            pool.rolls([2, 3])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("nomansland:hardtack").setCount([3, 6])
            )
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:brown_mushroom").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("nomansland:field_mushroom").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("nomansland:trail_mix").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("create:wheat_flour").withWeight(10).setCount([3, 5])
            )
            pool.addEntry(
                LootEntry.of("minecraft:baked_potato").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potato").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:golden_carrot").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("brewinandchewin:old_wine").withWeight(2).jsonFunction({
                    function: "brewinandchewin:randomise_old_wine"})
            )
            pool.rolls([3, 4])
        })

    event.create("wayfarer:inhabited_food")
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:apple").withWeight(20).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("nomansland:pear").withWeight(20).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:carrot").withWeight(20).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potato").withWeight(20).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:beetroot").withWeight(20).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("farmersdelight:cabbage").withWeight(20).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("farmersdelight:cabbage_leaf").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("farmersdelight:tomato").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("farmersdelight:rice").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("farmersdelight:onion").withWeight(20).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("snowyspirit:ginger").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:sweet_berries").withWeight(10).setCount([3, 5])
            )
            pool.addEntry(
                LootEntry.of("nomansland:pine_nuts").withWeight(10).setCount([3, 5])
            )
            pool.addEntry(
                LootEntry.of("nomansland:walnuts").withWeight(10).setCount([3, 5])
            )
            pool.addEntry(
                LootEntry.of("minecraft:brown_mushroom").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("nomansland:field_mushroom").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("create:wheat_flour").withWeight(10).setCount([3, 5])
            )
            pool.addEntry(
                LootEntry.of("farmersdelight:straw").withWeight(20).setCount([3, 5])
            )
            pool.rolls([2, 4])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:cooked_beef").withWeight(10).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:cooked_chicken").withWeight(10).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:cooked_porkchop").withWeight(10).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:cooked_mutton").withWeight(5).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:cooked_rabbit").withWeight(5).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("nomansland:horse_steak").withWeight(5).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("nomansland:cooked_venison").withWeight(5).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("brewinandchewin:cooked_sausage").withWeight(5).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("farmersdelight:smoked_ham").withWeight(3)
            )
            pool.rolls([1, 3])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:egg").withWeight(10).setCount([3, 5])
            )
            pool.addEntry(
                LootEntry.of("minecraft:sugar").withWeight(10).setCount([3, 5])
            )
            pool.addEntry(
                LootEntry.of("minecraft:bowl").withWeight(10).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:spoon").withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("minecraft:glass_bottle").withWeight(10).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:water").withWeight(10).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:honey_bottle").withWeight(5).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("farmersdelight:milk_bottle").withWeight(5).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("brewinandchewin:rennet").withWeight(5).setCount([1, 3])
            )
            pool.rolls([1, 3])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:bread").withWeight(15).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("nomansland:trail_mix").withWeight(5).setCount([3, 5])
            )
            pool.addEntry(
                LootEntry.of("brewinandchewin:flaxen_cheese_wedge").withWeight(5).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("brewinandchewin:apple_jelly").withWeight(5).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("brewinandchewin:sweet_berry_jam").withWeight(5).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("abundant_atmosphere:squashberry_jam").withWeight(5).setCount([1, 2])
            )
            pool.rolls([1, 2])
        })

    event.create("wayfarer:wither_food")
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:wither_rose").withWeight(7).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:coal").withWeight(7).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("supplementaries:ash").withWeight(15).setCount([4, 8])
            )
            pool.addEntry(
                LootEntry.of("minecraft:rotten_flesh").withWeight(5).setCount([3, 5])
            )
            pool.addEntry(
                LootEntry.of("minecraft:bone").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:red_mushroom").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:brown_mushroom").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:glass_bottle").withWeight(10).setCount([2, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:bowl").withWeight(10).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:spoon").withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_nugget").withWeight(5).setCount([3, 6])
            )
            pool.rolls([2, 3])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("nomansland:hardtack").withWeight(25).setCount([4, 8])
            )
            pool.addEntry(
                LootEntry.of("minecraft:golden_carrot").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:golden_apple").withWeight(5).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:enchanted_golden_apple").withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:nether_wart").withWeight(10).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("brewinandchewin:old_wine").withWeight(3).jsonFunction({
                    function: "brewinandchewin:randomise_old_wine"
                })
            )
            pool.rolls([2, 4])
        })

    event.create("wayfarer:piglin_food")
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:bowl").withWeight(5).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:spoon").withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:crimson_fungus").withWeight(10).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("brewinandchewin:rennet").withWeight(3).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_nugget").withWeight(7).setCount([3, 6])
            )
            pool.rolls([2, 3])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:cooked_porkchop").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("brewinandchewin:cooked_sausage").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("brewinandchewin:jerky").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("farmersdelight:smoked_ham").withWeight(5).setCount([1, 2])
            )
            pool.rolls([3, 4])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:golden_carrot").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:golden_apple").withWeight(7).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:enchanted_golden_apple").withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:nether_wart").withWeight(7).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("brewinandchewin:scarlet_cheese_wedge").withWeight(5).setCount([1, 3])
            )
            pool.rolls([1, 2])
        })

    event.create("wayfarer:wine")
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:glass_bottle").withWeight(10).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:water").withWeight(10).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("brewinandchewin:label").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("supplementaries:goblet").withWeight(5).setCount([1, 2])
            )
            pool.rolls([2, 3])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("brewinandchewin:red_grapes").withWeight(10).setCount([4, 8])
            )
            pool.addEntry(
                LootEntry.of("brewinandchewin:white_grapes").withWeight(15).setCount([4, 8])
            )
            pool.addEntry(
                LootEntry.of("brewinandchewin:old_wine").withWeight(10).jsonFunction({
                    function: "brewinandchewin:randomise_old_wine"})
            )
            pool.rolls([2, 3])
        })

//materials
    event.create("wayfarer:basic_materials")
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("wayfarer:cobweb_alt").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("minecraft:stick").withWeight(10).setCount([3, 6])
            )
            pool.rolls([1, 2])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:string").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("farmersdelight:straw").withWeight(10).setCount([2, 5])
            )
            pool.addEntry(
                LootEntry.of("minecraft:rabbit_hide").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:flint").withWeight(10).setCount([2, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:raw_copper").withWeight(10).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:raw_tin").withWeight(10).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_nugget").withWeight(5).setCount([3, 6])
            )
            pool.rolls([3, 4])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:arrow").withWeight(20).setCount([3, 7])
            )
            pool.addEntry(
                LootEntry.of("nomansland:wooden_scaffolding").withWeight(10).setCount([4, 8])
            )
            pool.addEntry(
                LootEntry.of("farmersdelight:rope").withWeight(20).setCount([4, 8])
            )
            pool.addEntry(
                LootEntry.of("nomansland:bandage").withWeight(7).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("shieldexp:wooden_shield").withWeight(3).damage([0.1, 0.6])
            )
            pool.rolls([2, 3])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("wayfarer:tiny_horseshoe").damage([0.2, 0.8])
            )
            pool.when(conditions => {
                conditions.randomChance(0.05)
            })
        })

    event.create("wayfarer:medium_materials")
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("wayfarer:cobweb_alt").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("minecraft:stick").withWeight(5).setCount([2, 4])
            )
            pool.rolls([1, 2])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:string").withWeight(10).setCount([3, 5])
            )
            pool.addEntry(
                LootEntry.of("minecraft:leather").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:coal").withWeight(15).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:wax").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_ingot").withWeight(5).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_nugget").withWeight(5).setCount([3, 10])
            )
            pool.addEntry(
                LootEntry.of("minecraft:redstone").withWeight(10).setCount([3, 5])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gunpowder").withWeight(10).setCount([2, 4])
            )
            pool.rolls([2, 3])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("farmersdelight:rope").withWeight(20).setCount([5, 10])
            )
            pool.addEntry(
                LootEntry.of("nomansland:wooden_scaffolding").withWeight(10).setCount([5, 10])
            )
            pool.addEntry(
                LootEntry.of("minecraft:torch").withWeight(20).setCount([4, 8])
            )
            pool.addEntry(
                LootEntry.of("minecraft:arrow").withWeight(20).setCount([6, 12])
            )
            pool.addEntry(
                LootEntry.of("nomansland:firebomb").withWeight(10).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("caverns_and_chasms:kunai").withWeight(15).setCount([4, 8])
            )
            pool.addEntry(
                LootEntry.of("nomansland:bandage").withWeight(15).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("nomansland:antidote_bandage").withWeight(5).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("nomansland:medicinal_bandage").withWeight(5).setCount([1, 2])
            )
            pool.rolls([2, 4])
        })

    event.create("wayfarer:high_materials")
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("wayfarer:cobweb_alt").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("minecraft:stick").withWeight(5).setCount([2, 4])
            )
            pool.rolls([1, 2])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:string").withWeight(10).setCount([4, 8])
            )
            pool.addEntry(
                LootEntry.of("minecraft:leather").withWeight(10).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:wax").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_ingot").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_nugget").withWeight(5).setCount([6, 12])
            )
            pool.addEntry(
                LootEntry.of("minecraft:redstone").withWeight(10).setCount([6, 12])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gunpowder").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gray_wool").withWeight(30).setCount([5, 10]).when(c => c.matchStructure("minecraft:ancient_city"))
            )
            pool.addEntry(
                LootEntry.of("minecraft:gray_carpet").withWeight(30).setCount([5, 10]).when(c => c.matchStructure("minecraft:ancient_city"))
            )
            pool.addEntry(
                LootEntry.of("wayfarer:rift_sediment").withWeight(10).setCount([3, 6]).when(c => c.matchStructure("minecraft:stronghold"))
            )
            pool.rolls([3, 4])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("farmersdelight:rope").withWeight(5).setCount([5, 10])
            )
            pool.addEntry(
                LootEntry.of("nomansland:wooden_scaffolding").withWeight(5).setCount([5, 10])
            )
            pool.addEntry(
                LootEntry.of("minecraft:arrow").withWeight(10).setCount([6, 12])
            )
            pool.addEntry(
                LootEntry.of("minecraft:torch").withWeight(15).setCount([4, 8])
            )
            pool.addEntry(
                LootEntry.of("nomansland:firebomb").withWeight(10).setCount([2, 3])
            )
            pool.addEntry(
                LootEntry.of("caverns_and_chasms:kunai").withWeight(10).setCount([6, 10])
            )
            pool.addEntry(
                LootEntry.of("nomansland:bandage").withWeight(15).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("nomansland:antidote_bandage").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("nomansland:medicinal_bandage").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("caverns_and_chasms:zirconia").withWeight(3)
            )
            pool.addEntry(
                LootEntry.of("minecraft:echo_shard").withWeight(10).setCount([1, 3]).when(c => c.matchStructure("minecraft:ancient_city"))
            )
            pool.addEntry(
                LootEntry.of("minecraft:ender_pearl").withWeight(10).setCount([1, 3]).when(c => c.matchStructure("minecraft:stronghold"))
            )
            pool.rolls([3, 5])
        })

    event.create("wayfarer:mine_materials")
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("wayfarer:cobweb_alt").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("nomansland:pebbles").withWeight(15).setCount([3, 5])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:silverfish_eggs").withWeight(5).setCount([1, 2])
            )
            pool.rolls([1, 2])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:torch").withWeight(20).setCount([4, 8])
            )
            pool.addEntry(
                LootEntry.of("minecraft:stick").withWeight(20).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:coal").withWeight(20).setCount([3, 5])
            )
            pool.addEntry(
                LootEntry.of("minecraft:string").withWeight(10).setCount([3, 5])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gunpowder").withWeight(15).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("nomansland:hardtack").withWeight(20).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("farmersdelight:rope").withWeight(20).setCount([5, 10])
            )
            pool.addEntry(
                LootEntry.of("nomansland:wooden_scaffolding").withWeight(10).setCount([5, 10])
            )
            pool.addEntry(
                LootEntry.of("nomansland:explosive").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("nomansland:bandage").withWeight(7).setCount([2, 5])
            )
            pool.addEntry(
                LootEntry.of("nomansland:medicinal_bandage").withWeight(3).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("nomansland:antidote_bandage").withWeight(10).setCount([2, 5])
            )
            pool.addEntry(
                LootEntry.of("caverns_and_chasms:kunai").withWeight(7).setCount([4, 8])
            )
            pool.rolls([3, 4])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:chain").withWeight(10).setCount([4, 8])
            )
            pool.addEntry(
                LootEntry.of("minecraft:rail").withWeight(20).setCount([4, 8])
            )
            pool.addEntry(
                LootEntry.of("minecraft:powered_rail").withWeight(10).setCount([3, 5])
            )
            pool.addEntry(
                LootEntry.of("minecraft:bucket").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("wayward:depth_meter").withWeight(5)
            )
            pool.addEntry(
                LootEntry.of("nomansland:charcoal_filter").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("passager:chalk").withWeight(10)
            )
            pool.rolls([2, 3])
        })

    event.create("wayfarer:wither_materials")
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:wither_rose").withWeight(7).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:coal").withWeight(7).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("supplementaries:ash").withWeight(15).setCount([4, 8])
            )
            pool.addEntry(
                LootEntry.of("minecraft:glass_bottle").withWeight(5).setCount([2, 3])
            )
            pool.rolls([1, 3])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:string").withWeight(10).setCount([4, 8])
            )
            pool.addEntry(
                LootEntry.of("minecraft:leather").withWeight(10).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:wax").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_ingot").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_nugget").withWeight(5).setCount([6, 12])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:lead_ingot").withWeight(15).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:lead_nugget").withWeight(10).setCount([6, 12])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gunpowder").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:grume").withWeight(5).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:obsidian").withWeight(7).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:crying_obsidian").withWeight(3).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:rift_sediment").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:blaze_powder").withWeight(10).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:blaze_rod").withWeight(10).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:coke_coal").withWeight(5).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:netherite_scrap").withWeight(3).setCount([1, 3])
            )
            pool.rolls([3, 4])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:fire_charge").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("nomansland:firebomb").withWeight(5).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:arrow").withWeight(15).setCount([6, 12])
            )
            pool.addEntry(
                LootEntry.of("caverns_and_chasms:kunai").withWeight(10).setCount([5, 8])
            )
            pool.addEntry(
                LootEntry.of("nomansland:bandage").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("nomansland:warding_bandage").withWeight(5).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:strong_healing").withWeight(4).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:strong_regeneration").withWeight(2).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:long_regeneration").withWeight(2).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:fire_resistance").withWeight(3).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:long_fire_resistance").withWeight(2).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:golden_apple").withWeight(8).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:enchanted_golden_apple").withWeight(1)
            )
            pool.rolls([3, 4])
        })

    event.create("wayfarer:piglin_materials")
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:gold_ingot").withWeight(15).setCount([4, 8])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_nugget").withWeight(10).setCount([6, 12])
            )
            pool.addEntry(
                LootEntry.of("minecraft:rabbit_hide").withWeight(15).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:leather").withWeight(15).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:wax").withWeight(10).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("supplementaries:ash").withWeight(10).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:coal").withWeight(10).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:grume").withWeight(10).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:rift_sediment").withWeight(5).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:obsidian").withWeight(7).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:crying_obsidian").withWeight(3).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:rift_sediment").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:blaze_powder").withWeight(5).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:coke_coal").withWeight(5).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:netherite_scrap").withWeight(3).setCount([1, 3])
            )
            pool.rolls([4, 6])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:fire_charge").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("nomansland:firebomb").withWeight(5).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:arrow").withWeight(15).setCount([6, 12])
            )
            pool.addEntry(
                LootEntry.of("nomansland:incendiary_arrow").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("caverns_and_chasms:kunai").withWeight(10).setCount([5, 8])
            )
            pool.addEntry(
                LootEntry.of("nomansland:bandage").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("nomansland:warding_bandage").withWeight(5).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:strong_healing").withWeight(4).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:strong_regeneration").withWeight(2).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:long_regeneration").withWeight(2).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:fire_resistance").withWeight(3).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:long_fire_resistance").withWeight(2).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:golden_apple").withWeight(8).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:enchanted_golden_apple").withWeight(1)
            )
            pool.rolls([3, 4])
        })

//library
    event.create("wayfarer:medium_library")
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("wayfarer:cobweb_alt").withWeight(15)
            )
            pool.addEntry(
                LootEntry.of("minecraft:glass_bottle").withWeight(10).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:book").withWeight(20).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:paper").withWeight(20).setCount([4, 8])
            )
            pool.addEntry(
                LootEntry.of("minecraft:feather").withWeight(10).setCount([2, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:leather").withWeight(5).setCount([1, 3])
            )
            pool.rolls(4)
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:emerald").withWeight(15).setCount([3, 5])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_ingot").withWeight(5).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_nugget").withWeight(10).setCount([5, 10])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:silver_nugget").withWeight(7).setCount([5, 10])
            )
            pool.addEntry(
                LootEntry.of("minecraft:diamond").withWeight(3)
            )
            pool.addEntry(
                LootEntry.of("wayfarer:scribing_tools").withWeight(15).damage([0.2, 0.8])
            )
            pool.addEntry(
                LootEntry.of("minecraft:name_tag").withWeight(10).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:arcane_tome").withWeight(1)
            )
            pool.addEntry(
                LootEntry.reference("wayfarer:medium_rings").withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("caverns_and_chasms:monocle").withWeight(2)
            )
            pool.rolls([2, 3])
        })

    event.create("wayfarer:high_library")
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("wayfarer:cobweb_alt").withWeight(15)
            )
            pool.addEntry(
                LootEntry.of("minecraft:glass_bottle").withWeight(10).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:book").withWeight(20).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:paper").withWeight(20).setCount([4, 8])
            )
            pool.addEntry(
                LootEntry.of("minecraft:feather").withWeight(10).setCount([2, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:leather").withWeight(5).setCount([1, 3])
            )
            pool.rolls([3, 5])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:emerald").withWeight(30).setCount([4, 8])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_ingot").withWeight(20).setCount([2, 5])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_nugget").withWeight(10).setCount([6, 12])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:silver_nugget").withWeight(12).setCount([6, 12])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:silver_ingot").withWeight(8).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:diamond").withWeight(6).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:scribing_tools").withWeight(30).damage([0.2, 0.8])
            )
            pool.addEntry(
                LootEntry.of("minecraft:name_tag").withWeight(20).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("supplementaries:antique_ink").withWeight(10)
            )
            pool.addEntry(
                LootEntry.reference("wayfarer:high_rings").withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("wayfarer:arcane_tome").withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("newworld:illager_tome").withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("wayfarer:arcane_tome").withWeight(1).when(c => c.matchStructure("minecraft:stronghold"))
            )
            pool.addEntry(
                LootEntry.of("newworld:illager_tome").withWeight(1).when(c => c.matchStructure("minecraft:ancient_city"))
            )
            pool.addEntry(
                LootEntry.of("caverns_and_chasms:monocle").withWeight(4)
            )
            pool.rolls([2, 3])
        })

    event.create("wayfarer:wither_library")
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:wither_rose").withWeight(7).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:coal").withWeight(7).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("supplementaries:ash").withWeight(20).setCount([4, 8])
            )
            pool.addEntry(
                LootEntry.of("minecraft:book").withWeight(15).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:paper").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:feather").withWeight(5).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:leather").withWeight(5).setCount([1, 3])
            )
            pool.rolls([3, 5])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:emerald").withWeight(15).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_ingot").withWeight(10).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_nugget").withWeight(5).setCount([6, 12])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:silver_nugget").withWeight(7).setCount([6, 12])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:silver_ingot").withWeight(5).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:diamond").withWeight(3).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:scribing_tools").withWeight(15).damage([0.2, 0.8])
            )
            pool.addEntry(
                LootEntry.of("minecraft:name_tag").withWeight(10).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("supplementaries:antique_ink").withWeight(5)
            )
            pool.addEntry(
                LootEntry.reference("wayfarer:nether_rings").withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("wayfarer:arcane_tome").withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("newworld:illager_tome").withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("caverns_and_chasms:monocle").withWeight(2)
            )
            pool.rolls([2, 3])
        })

//mine
    event.create("wayfarer:basic_mine")
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:dirt").withWeight(20).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gravel").withWeight(15).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("nomansland:pebbles").withWeight(15).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:cobblestone").withWeight(15).setCount([3, 6])
            )
            pool.rolls([2, 3])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:raw_copper").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:raw_tin").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:clay_ball").withWeight(15).setCount([8, 16])
            )
            pool.addEntry(
                LootEntry.of("minecraft:clay").withWeight(5).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:coal").withWeight(10).setCount([2, 4])
            )
            pool.rolls([1, 2])
        })

    event.create("wayfarer:medium_mine")
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:cobblestone").withWeight(15).setCount([4, 10])
            )
            pool.addEntry(
                LootEntry.of("minecraft:cobbled_deepslate").withWeight(10).setCount([4, 10])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gravel").withWeight(10).setCount([4, 10])
            )
            pool.addEntry(
                LootEntry.of("nomansland:silt").withWeight(10).setCount([4, 10])
            )
            pool.addEntry(
                LootEntry.of("nomansland:pebbles").withWeight(15).setCount([4, 10])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:silverfish_eggs").withWeight(3).setCount([1, 2])
            )
            pool.rolls([2, 3])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:coal").withWeight(20).setCount([3, 5])
            )
            pool.addEntry(
                LootEntry.of("minecraft:raw_copper").withWeight(20).setCount([3, 5]).matchBiome("nomansland:caves")
            )
            pool.addEntry(
                LootEntry.of("minecraft:raw_iron").withWeight(15).setCount([3, 5])
            )
            pool.addEntry(
                LootEntry.of("minecraft:raw_gold").withWeight(10).setCount([3, 5])
            )
            pool.addEntry(
                LootEntry.of("minecraft:lapis_lazuli").withWeight(10).setCount([3, 5])
            )
            pool.addEntry(
                LootEntry.of("minecraft:redstone").withWeight(10).setCount([4, 8])
            )
            pool.addEntry(
                LootEntry.of("minecraft:diamond").withWeight(3).matchBiome("nomansland:cave_depths")
            )
            pool.addEntry(
                LootEntry.of("wayfarer:raw_silver").withWeight(2).matchBiome("nomansland:cave_depths")
            )
            pool.rolls([2, 4])
        })

    event.create("wayfarer:high_mine")
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:cobblestone").withWeight(15).setCount([4, 10])
            )
            pool.addEntry(
                LootEntry.of("minecraft:cobbled_deepslate").withWeight(10).setCount([4, 10])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gravel").withWeight(10).setCount([4, 10])
            )
            pool.addEntry(
                LootEntry.of("nomansland:silt").withWeight(10).setCount([4, 10])
            )
            pool.addEntry(
                LootEntry.of("nomansland:pebbles").withWeight(15).setCount([4, 10])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:silverfish_eggs").withWeight(3).setCount([1, 2])
            )
            pool.rolls([2, 3])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:coal").withWeight(10).setCount([4, 8])
            )
            pool.addEntry(
                LootEntry.of("minecraft:raw_iron").withWeight(15).setCount([4, 8])
            )
            pool.addEntry(
                LootEntry.of("minecraft:raw_gold").withWeight(10).setCount([4, 8])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:raw_lead").withWeight(5).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:lapis_lazuli").withWeight(10).setCount([4, 8])
            )
            pool.addEntry(
                LootEntry.of("minecraft:redstone").withWeight(10).setCount([6, 10])
            )
            pool.addEntry(
                LootEntry.of("nomansland:sulfur").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("nomansland:orpiment").withWeight(3).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:diamond").withWeight(3).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:raw_silver").withWeight(2).setCount([1, 2])
            )
            pool.rolls([3, 4])
        })

    event.create("wayfarer:badlands_mine")
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:cobblestone").withWeight(20).setCount([4, 10])
            )
            pool.addEntry(
                LootEntry.of("minecraft:terracotta").withWeight(20).setCount([4, 10])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gravel").withWeight(10).setCount([4, 10])
            )
            pool.addEntry(
                LootEntry.of("minecraft:red_sand").withWeight(10).setCount([4, 10])
            )
            pool.addEntry(
                LootEntry.of("nomansland:pebbles").withWeight(15).setCount([4, 10])
            )
            pool.rolls([2, 3])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:coal").withWeight(10).setCount([3, 5])
            )
            pool.addEntry(
                LootEntry.of("minecraft:raw_gold").withWeight(20).setCount([4, 8])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:raw_tin").withWeight(10).setCount([3, 5])
            )
            pool.addEntry(
                LootEntry.of("minecraft:raw_copper").withWeight(5).setCount([2, 4])
            )
            pool.rolls([1, 3])
        })

//reward
    event.create("wayfarer:medium_reward")
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("wayfarer:cobweb_alt")
            )
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:arrow").withWeight(20).setCount([6, 12])
            )
            pool.addEntry(
                LootEntry.of("nomansland:firebomb").withWeight(5).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:healing").withWeight(5).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:regeneration").withWeight(5).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("caverns_and_chasms:kunai").withWeight(10).setCount([4, 8])
            )
            pool.addEntry(
                LootEntry.of("nomansland:bandage").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("nomansland:antidote_bandage").withWeight(5).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("nomansland:medicinal_bandage").withWeight(5).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:golden_apple").withWeight(10)
            )
            pool.rolls([2, 3])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:emerald").withWeight(15).setCount([3, 5])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_ingot").withWeight(5).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_nugget").withWeight(10).setCount([5, 10])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:silver_nugget").withWeight(7).setCount([5, 10])
            )
            pool.addEntry(
                LootEntry.of("minecraft:diamond").withWeight(3)
            )
            pool.rolls([1, 2])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:name_tag").withWeight(10).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_sword").withWeight(6).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_axe").withWeight(6).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_knife").withWeight(3).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_sword[wayfarer:upgrade_count=1]").withWeight(4).damage([0.1, 0.4])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_axe[wayfarer:upgrade_count=1]").withWeight(4).damage([0.1, 0.4])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_knife[wayfarer:upgrade_count=1]").withWeight(2).damage([0.1, 0.4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:bow").withWeight(10).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:shield").withWeight(7).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("shieldexp:golden_shield").withWeight(3).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:chainmail_helmet").damage([0.1, 0.6]).withWeight(3)
            )
            pool.addEntry(
                LootEntry.of("minecraft:chainmail_chestplate").damage([0.1, 0.6]).withWeight(3)
            )
            pool.addEntry(
                LootEntry.of("minecraft:chainmail_leggings").damage([0.1, 0.6]).withWeight(3)
            )
            pool.addEntry(
                LootEntry.of("minecraft:chainmail_boots").damage([0.1, 0.6]).withWeight(3)
            )
            pool.addEntry(
                LootEntry.of("minecraft:chainmail_helmet[wayfarer:upgrade_count=1]").damage([0.1, 0.4]).withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("minecraft:chainmail_chestplate[wayfarer:upgrade_count=1]").damage([0.1, 0.4]).withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("minecraft:chainmail_leggings[wayfarer:upgrade_count=1]").damage([0.1, 0.4]).withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("minecraft:chainmail_boots[wayfarer:upgrade_count=1]").damage([0.1, 0.4]).withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("supplementaries:quiver").withWeight(8)
            )
            pool.addEntry(
                LootEntry.of("minecraft:saddle").withWeight(8)
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_horse_armor").withWeight(4)
            )
            pool.addEntry(
                LootEntry.of("minecraft:golden_horse_armor").withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("nomansland:warding_effigy").withWeight(10)
            )
            pool.addEntry(
                LootEntry.reference("wayfarer:medium_rings").withWeight(2)
            )
            pool.rolls([1, 2])
        })

    event.create("wayfarer:high_reward")
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("wayfarer:cobweb_alt")
            )
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:arrow").withWeight(15).setCount([6, 12])
            )
            pool.addEntry(
                LootEntry.of("nomansland:firebomb").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:strong_healing").withWeight(15).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:strong_regeneration").withWeight(7).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:long_regeneration").withWeight(7).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("caverns_and_chasms:kunai").withWeight(10).setCount([6, 10])
            )
            pool.addEntry(
                LootEntry.of("nomansland:bandage").withWeight(10).setCount([4, 8])
            )
            pool.addEntry(
                LootEntry.of("nomansland:antidote_bandage").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("nomansland:medicinal_bandage").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("nomansland:warding_bandage").withWeight(5).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:golden_apple").withWeight(10).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:enchanted_golden_apple").withWeight(2)
            )
            pool.rolls([3, 5])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:emerald").withWeight(15).setCount([4, 8])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_ingot").withWeight(10).setCount([2, 5])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_nugget").withWeight(5).setCount([6, 12])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:silver_nugget").withWeight(6).setCount([6, 12])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:silver_ingot").withWeight(4).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:diamond").withWeight(3).setCount([1, 2])
            )
            pool.rolls([2, 3])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_sword[wayfarer:upgrade_count=1]").withWeight(4).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_axe[wayfarer:upgrade_count=1]").withWeight(4).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_knife[wayfarer:upgrade_count=1]").withWeight(2).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_sword[wayfarer:upgrade_count=2]").withWeight(3).damage([0.1, 0.4])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_axe[wayfarer:upgrade_count=2]").withWeight(3).damage([0.1, 0.4])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_knife[wayfarer:upgrade_count=2]").withWeight(1).damage([0.1, 0.4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:crossbow").withWeight(7).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("shieldexp:golden_shield").withWeight(4).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("shieldexp:iron_shield").withWeight(3).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_helmet[wayfarer:upgrade_count=1]").withWeight(4).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_chestplate[wayfarer:upgrade_count=1]").withWeight(4).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_leggings[wayfarer:upgrade_count=1]").withWeight(4).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_boots[wayfarer:upgrade_count=1]").withWeight(4).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_helmet[wayfarer:upgrade_count=2]").withWeight(3).damage([0.1, 0.4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_chestplate[wayfarer:upgrade_count=2]").withWeight(3).damage([0.1, 0.4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_leggings[wayfarer:upgrade_count=2]").withWeight(3).damage([0.1, 0.4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_boots[wayfarer:upgrade_count=2]").withWeight(3).damage([0.1, 0.4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:saddle").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_horse_armor").withWeight(4)
            )
            pool.addEntry(
                LootEntry.of("minecraft:golden_horse_armor").withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("nomansland:warding_effigy").withWeight(20).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.reference("wayfarer:high_rings").withWeight(3)
            )
            pool.addEntry(
                LootEntry.of("caverns_and_chasms:zirconia").withWeight(5).setCount([1, 2])
            )
            pool.rolls([1, 2])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:echo_shard").withWeight(10).setCount([1, 3]).when(c => c.matchStructure("minecraft:ancient_city"))
            )
            pool.addEntry(
                LootEntry.of("minecraft:ender_pearl").withWeight(10).setCount([1, 3]).when(c => c.matchStructure("minecraft:stronghold"))
            )
            pool.addEntry(
                LootEntry.of("minecraft:ender_eye").withWeight(7).when(c => c.matchStructure("minecraft:stronghold"))
            )
            pool.addEntry(
                LootEntry.of("wayfarer:discharged_matrix").withWeight(3).when(c => c.matchStructure("minecraft:stronghold"))
            )
            pool.when(conditions => {
                conditions.randomChance(0.5)
            })
        })

    event.create("wayfarer:mine_reward")
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:name_tag").withWeight(20).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_pickaxe").withWeight(12).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_shovel").withWeight(12).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_pickaxe[wayfarer:upgrade_count=1]").withWeight(8).damage([0.1, 0.4])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_shovel[wayfarer:upgrade_count=1]").withWeight(8).damage([0.1, 0.4])
            )
            pool.addEntry(
                LootEntry.of("nomansland:gas_mask").withWeight(20)
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:healing").withWeight(10).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:regeneration").withWeight(10).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:golden_apple").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("minecraft:enchanted_golden_apple").withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("nomansland:warding_effigy").withWeight(10).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.reference("wayfarer:medium_rings").withWeight(3)
            )
            pool.rolls([1, 2])
        })

    event.create("wayfarer:badlands_mine_reward")
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:name_tag").withWeight(20).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_pickaxe").withWeight(20).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_shovel").withWeight(20).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:golden_apple").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("nomansland:warding_effigy").withWeight(5)
            )
        })

    event.create("wayfarer:wither_reward")
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:wither_rose").withWeight(7).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:coal").withWeight(7).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("supplementaries:ash").withWeight(15).setCount([4, 8])
            )
            pool.rolls([1, 3])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:fire_charge").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("nomansland:firebomb").withWeight(5).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:arrow").withWeight(15).setCount([6, 12])
            )
            pool.addEntry(
                LootEntry.of("caverns_and_chasms:kunai").withWeight(10).setCount([5, 8])
            )
            pool.addEntry(
                LootEntry.of("nomansland:bandage").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("nomansland:warding_bandage").withWeight(5).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:strong_healing").withWeight(4).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:strong_regeneration").withWeight(2).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:long_regeneration").withWeight(2).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:fire_resistance").withWeight(3).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:long_fire_resistance").withWeight(2).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:golden_apple").withWeight(8).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:enchanted_golden_apple").withWeight(1)
            )
            pool.rolls([3, 4])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:emerald").withWeight(15).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_ingot").withWeight(10).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_nugget").withWeight(5).setCount([6, 12])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:silver_nugget").withWeight(6).setCount([6, 12])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:silver_ingot").withWeight(4).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:diamond").withWeight(3).setCount([1, 2])
            )
            pool.rolls([2, 3])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("wayfarer:wilted_greatsword").withWeight(3).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_sword[wayfarer:upgrade_count=1]").withWeight(2).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_axe[wayfarer:upgrade_count=1]").withWeight(2).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_knife[wayfarer:upgrade_count=1]").withWeight(1).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_sword[wayfarer:upgrade_count=2]").withWeight(3).damage([0.1, 0.4])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_axe[wayfarer:upgrade_count=2]").withWeight(3).damage([0.1, 0.4])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_knife[wayfarer:upgrade_count=2]").withWeight(2).damage([0.1, 0.4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:crossbow").withWeight(8).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("shieldexp:golden_shield").withWeight(6).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("shieldexp:iron_shield").withWeight(3).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_helmet[wayfarer:upgrade_count=1]").withWeight(4).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_chestplate[wayfarer:upgrade_count=1]").withWeight(4).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_leggings[wayfarer:upgrade_count=1]").withWeight(4).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_boots[wayfarer:upgrade_count=1]").withWeight(4).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_helmet[wayfarer:upgrade_count=2]").withWeight(3).damage([0.1, 0.4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_chestplate[wayfarer:upgrade_count=2]").withWeight(3).damage([0.1, 0.4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_leggings[wayfarer:upgrade_count=2]").withWeight(3).damage([0.1, 0.4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_boots[wayfarer:upgrade_count=2]").withWeight(3).damage([0.1, 0.4])
            )
            pool.addEntry(
                LootEntry.reference("wayfarer:nether_rings").withWeight(3)
            )
            pool.addEntry(
                LootEntry.of("minecraft:map").jsonFunction({
                    "function": "minecraft:exploration_map",
                    "destination": "minecraft:bastion_remnant",
                    "decoration": "target_point",
                    "skip_existing_chunks": false
                }).setName("Bastion Map").withWeight(2)
            )
            pool.rolls([1, 2])
        })

    event.create("wayfarer:piglin_reward")
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:fire_charge").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("nomansland:firebomb").withWeight(5).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:arrow").withWeight(15).setCount([6, 12])
            )
            pool.addEntry(
                LootEntry.of("nomansland:incendiary_arrow").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("caverns_and_chasms:kunai").withWeight(10).setCount([5, 8])
            )
            pool.addEntry(
                LootEntry.of("nomansland:bandage").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("nomansland:warding_bandage").withWeight(5).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:strong_healing").withWeight(4).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:strong_regeneration").withWeight(2).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:long_regeneration").withWeight(2).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:fire_resistance").withWeight(3).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:long_fire_resistance").withWeight(2).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:golden_apple").withWeight(8).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:enchanted_golden_apple").withWeight(1)
            )
            pool.rolls([3, 4])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:gold_ingot").withWeight(15).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_nugget").withWeight(5).setCount([6, 12])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:silver_nugget").withWeight(6).setCount([6, 12])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:silver_ingot").withWeight(4).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:diamond").withWeight(3).setCount([1, 2])
            )
            pool.rolls([2, 3])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:mace").withWeight(3).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_sword[wayfarer:upgrade_count=1]").withWeight(2).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_axe[wayfarer:upgrade_count=1]").withWeight(2).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_knife[wayfarer:upgrade_count=1]").withWeight(1).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_sword[wayfarer:upgrade_count=2]").withWeight(2).damage([0.1, 0.4])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_axe[wayfarer:upgrade_count=2]").withWeight(2).damage([0.1, 0.4])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_knife[wayfarer:upgrade_count=2]").withWeight(1).damage([0.1, 0.4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:golden_sword[wayfarer:upgrade_count=2]").withWeight(2).damage([0.1, 0.4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:golden_axe[wayfarer:upgrade_count=2]").withWeight(2).damage([0.1, 0.4])
            )
            pool.addEntry(
                LootEntry.of("farmersdelight:golden_knife[wayfarer:upgrade_count=2]").withWeight(1).damage([0.1, 0.4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:crossbow").withWeight(8).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:repeating_crossbow").withWeight(1).damage([0.1, 0.3])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:arbalest").withWeight(1).damage([0.1, 0.3])
            )
            pool.addEntry(
                LootEntry.of("shieldexp:golden_shield").withWeight(6).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("shieldexp:iron_shield").withWeight(3).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("piglinproliferation:buckler").withWeight(1).damage([0.1, 0.3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_helmet[wayfarer:upgrade_count=1]").withWeight(4).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_chestplate[wayfarer:upgrade_count=1]").withWeight(4).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_leggings[wayfarer:upgrade_count=1]").withWeight(4).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_boots[wayfarer:upgrade_count=1]").withWeight(4).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_helmet[wayfarer:upgrade_count=2]").withWeight(3).damage([0.1, 0.4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_chestplate[wayfarer:upgrade_count=2]").withWeight(3).damage([0.1, 0.4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_leggings[wayfarer:upgrade_count=2]").withWeight(3).damage([0.1, 0.4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_boots[wayfarer:upgrade_count=2]").withWeight(3).damage([0.1, 0.4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:saddle").withWeight(10)
            )
            pool.addEntry(
                LootEntry.reference("wayfarer:nether_rings").withWeight(3)
            )
            pool.addEntry(
                LootEntry.of("minecraft:map").jsonFunction({
                    "function": "minecraft:exploration_map",
                    "destination": "minecraft:fortress",
                    "decoration": "target_point",
                    "skip_existing_chunks": false
                }).setName("Fortress Map").withWeight(2)
            )
            pool.rolls([1, 2])
        })

//potions
    event.create("wayfarer:basic_potions")
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("wayfarer:cobweb_alt").withWeight(20)
            )
            pool.addEntry(
                LootEntry.of("minecraft:red_mushroom").withWeight(15).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:brown_mushroom").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:glass_bottle").withWeight(10).setCount([2, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:spider_eye").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:paper").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("abundant_atmosphere:puffball_spores").withWeight(5).setCount([2, 4])
            )
            pool.rolls([2, 3])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:fermented_spider_eye").withWeight(10).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:sugar").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:awkward").withWeight(10).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:splash_potion").addPotion("minecraft:weakness").withWeight(5).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:splash_potion").addPotion("minecraft:slowness").withWeight(5).setCount([1, 2])
            )
            pool.rolls([1, 2])
        })

    event.create("wayfarer:medium_potions")
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("wayfarer:cobweb_alt").withWeight(15)
            )
            pool.addEntry(
                LootEntry.of("minecraft:glass_bottle").withWeight(15).setCount([2, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:spider_eye").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:red_mushroom").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:brown_mushroom").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:paper").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("abundant_atmosphere:puffball_spores").withWeight(5).setCount([4, 8])
            )
            pool.rolls([2, 4])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:fermented_spider_eye").withWeight(15).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:redstone").withWeight(10).setCount([3, 5])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gunpowder").withWeight(10).setCount([3, 5])
            )
            pool.addEntry(
                LootEntry.of("minecraft:sugar").withWeight(10).setCount([3, 5])
            )
            pool.addEntry(
                LootEntry.of("nomansland:sulfur").withWeight(10).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("tolerable_creepers:creeper_spores").withWeight(5).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:slime_ball").withWeight(5).setCount([2, 3])
            )
            pool.addEntry(
                LootEntry.of("nomansland:resin").withWeight(5).setCount([2, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:dragon_breath").withWeight(5).setCount([1, 3])
            )
            pool.rolls([2, 3])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("nomansland:antidote_bandage").withWeight(5).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("nomansland:medicinal_bandage").withWeight(5).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:awkward").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:healing").withWeight(10).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:long_regeneration").withWeight(10).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:splash_potion").addPotion("minecraft:poison").withWeight(5).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:lingering_potion").addPotion("minecraft:poison").withWeight(3).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:splash_potion").addPotion("minecraft:slowness").withWeight(5).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:lingering_potion").addPotion("minecraft:slowness").withWeight(3).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:splash_potion").addPotion("minecraft:weakness").withWeight(5).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:lingering_potion").addPotion("minecraft:weakness").withWeight(3).setCount([1, 2])
            )
            pool.rolls([2, 3])
        })

    event.create("wayfarer:high_potions")
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("wayfarer:cobweb_alt").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("minecraft:glass_bottle").withWeight(15).setCount([2, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:spider_eye").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:red_mushroom").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:brown_mushroom").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:paper").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("abundant_atmosphere:puffball_spores").withWeight(5).setCount([4, 8])
            )
            pool.rolls([2, 4])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:awkward").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:fermented_spider_eye").withWeight(10).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:redstone").withWeight(10).setCount([3, 5])
            )
            pool.addEntry(
                LootEntry.of("minecraft:glowstone_dust").withWeight(10).setCount([3, 5])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gunpowder").withWeight(10).setCount([3, 5])
            )
            pool.addEntry(
                LootEntry.of("minecraft:sugar").withWeight(10).setCount([3, 5])
            )
            pool.addEntry(
                LootEntry.of("minecraft:magma_cream").withWeight(10).setCount([3, 5])
            )
            pool.addEntry(
                LootEntry.of("minecraft:glistering_melon_slice").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:dragon_breath").withWeight(10).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("tolerable_creepers:creeper_spores").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("nomansland:sulfur").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:slime_ball").withWeight(10).setCount([3, 5])
            )
            pool.addEntry(
                LootEntry.of("nomansland:resin").withWeight(10).setCount([3, 5])
            )
            pool.addEntry(
                LootEntry.of("caverns_and_chasms:zirconia").withWeight(3).setCount([1, 3])
            )
            pool.rolls([3, 5])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("nomansland:antidote_bandage").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("nomansland:medicinal_bandage").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:strong_healing").withWeight(15).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:strong_regeneration").withWeight(7).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:long_regeneration").withWeight(7).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:swiftness").withWeight(15).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:strength").withWeight(15).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:splash_potion").addPotion("minecraft:strong_poison").withWeight(3).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:splash_potion").addPotion("minecraft:long_poison").withWeight(3).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:lingering_potion").addPotion("minecraft:strong_poison").withWeight(2).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:lingering_potion").addPotion("minecraft:long_poison").withWeight(2).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:splash_potion").addPotion("minecraft:strong_slowness").withWeight(3).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:splash_potion").addPotion("minecraft:long_slowness").withWeight(3).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:lingering_potion").addPotion("minecraft:strong_slowness").withWeight(2).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:lingering_potion").addPotion("minecraft:long_slowness").withWeight(2).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:splash_potion").addPotion("minecraft:long_weakness").withWeight(5).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:lingering_potion").addPotion("minecraft:long_weakness").withWeight(5).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:splash_potion").addPotion("minecraft:strong_harming").withWeight(10).setCount([1, 3])
            )
            pool.rolls([2, 4])
        })

    event.create("wayfarer:wither_potions")
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:wither_rose").withWeight(7).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:coal").withWeight(7).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("supplementaries:ash").withWeight(15).setCount([4, 8])
            )
            pool.addEntry(
                LootEntry.of("minecraft:glass_bottle").withWeight(10).setCount([2, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:awkward").withWeight(10).setCount([2, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:red_mushroom").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:brown_mushroom").withWeight(5).setCount([2, 4])
            )
            pool.rolls([2, 4])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:glowstone_dust").withWeight(10).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gunpowder").withWeight(10).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:magma_cream").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:ghast_tear").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:glistering_melon_slice").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:blaze_powder").withWeight(10).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:mercury_droplet").withWeight(15).setCount([2, 3])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:rift_sediment").withWeight(10).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("caverns_and_chasms:zirconia").withWeight(5)
            )
            pool.rolls([2, 4])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("nomansland:antidote_bandage").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("nomansland:medicinal_bandage").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:fire_resistance").withWeight(10).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:long_fire_resistance").withWeight(10).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:strong_healing").withWeight(15).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:strong_regeneration").withWeight(7).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:long_regeneration").withWeight(7).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:swiftness").withWeight(15).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:strength").withWeight(15).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:splash_potion").addPotion("minecraft:strong_poison").withWeight(3).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:splash_potion").addPotion("minecraft:long_poison").withWeight(3).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:lingering_potion").addPotion("minecraft:strong_poison").withWeight(2).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:lingering_potion").addPotion("minecraft:long_poison").withWeight(2).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:splash_potion").addPotion("minecraft:strong_slowness").withWeight(3).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:splash_potion").addPotion("minecraft:long_slowness").withWeight(3).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:lingering_potion").addPotion("minecraft:strong_slowness").withWeight(2).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:lingering_potion").addPotion("minecraft:long_slowness").withWeight(2).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:splash_potion").addPotion("minecraft:long_weakness").withWeight(5).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:lingering_potion").addPotion("minecraft:long_weakness").withWeight(5).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:splash_potion").addPotion("minecraft:strong_harming").withWeight(10).setCount([1, 3])
            )
            pool.rolls([2, 4])
        })

    event.create("wayfarer:piglin_potions")
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:glass_bottle").withWeight(10).setCount([2, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:awkward").withWeight(10).setCount([2, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:red_mushroom").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:brown_mushroom").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:glowstone_dust").withWeight(10).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gunpowder").withWeight(10).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:magma_cream").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:ghast_tear").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:glistering_melon_slice").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:blaze_powder").withWeight(10).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:grume").withWeight(10).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:mercury_droplet").withWeight(10).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:rift_sediment").withWeight(10).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("caverns_and_chasms:zirconia").withWeight(5)
            )
            pool.rolls([3, 5])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("nomansland:antidote_bandage").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("nomansland:medicinal_bandage").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:fire_resistance").withWeight(10).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:long_fire_resistance").withWeight(10).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:strong_healing").withWeight(15).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:strong_regeneration").withWeight(7).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:long_regeneration").withWeight(7).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:swiftness").withWeight(15).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:strength").withWeight(15).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:splash_potion").addPotion("minecraft:strong_poison").withWeight(3).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:splash_potion").addPotion("minecraft:long_poison").withWeight(3).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:lingering_potion").addPotion("minecraft:strong_poison").withWeight(2).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:lingering_potion").addPotion("minecraft:long_poison").withWeight(2).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:splash_potion").addPotion("minecraft:strong_slowness").withWeight(3).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:splash_potion").addPotion("minecraft:long_slowness").withWeight(3).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:lingering_potion").addPotion("minecraft:strong_slowness").withWeight(2).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:lingering_potion").addPotion("minecraft:long_slowness").withWeight(2).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:splash_potion").addPotion("minecraft:long_weakness").withWeight(5).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:lingering_potion").addPotion("minecraft:long_weakness").withWeight(5).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:splash_potion").addPotion("minecraft:strong_harming").withWeight(10).setCount([1, 3])
            )
            pool.rolls([2, 4])
        })

//grave
    event.create("wayfarer:basic_grave")
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("wayfarer:cobweb_alt").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("minecraft:rotten_flesh").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:bone").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("nomansland:raw_grub").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:skeleton_skull").withWeight(1)
            )
            pool.rolls([1, 3])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:emerald").withWeight(5).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_nugget").withWeight(5).setCount([3, 6])
            )
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_sword").withWeight(5).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_axe").withWeight(5).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_knife").withWeight(2).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("farmersdelight:flint_knife").withWeight(1).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:bow").withWeight(5).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:shield").withWeight(7).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("shieldexp:wooden_shield").withWeight(3).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("supplementaries:quiver").withWeight(3)
            )
            pool.addEntry(
                LootEntry.of("caverns_and_chasms:cowl").damage([0.1, 0.6]).withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("minecraft:leather_helmet").damage([0.1, 0.6]).withWeight(3)
            )
            pool.addEntry(
                LootEntry.of("minecraft:leather_chestplate").damage([0.1, 0.6]).withWeight(3)
            )
            pool.addEntry(
                LootEntry.of("minecraft:leather_leggings").damage([0.1, 0.6]).withWeight(3)
            )
            pool.addEntry(
                LootEntry.of("minecraft:leather_boots").damage([0.1, 0.6]).withWeight(5)
            )
            pool.addEntry(
                LootEntry.of("wayfarer:raw_hide_helmet").damage([0.1, 0.6]).withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("wayfarer:raw_hide_chestplate").damage([0.1, 0.6]).withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("wayfarer:raw_hide_leggings").damage([0.1, 0.6]).withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("newworld:tombstone").withWeight(3)
            )
            pool.when(conditions => {
                conditions.randomChance(0.33)
            })
        })

    event.create("wayfarer:medium_grave")
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("wayfarer:cobweb_alt").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("minecraft:rotten_flesh").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:bone").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("nomansland:raw_grub").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:skeleton_skull").withWeight(1)
            )
            pool.rolls([1, 3])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:emerald").withWeight(20).setCount([2, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_ingot").withWeight(10).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_nugget").withWeight(20).setCount([4, 8])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:silver_nugget").withWeight(4).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("supplementaries:goblet").withWeight(3)
            )
            pool.addEntry(
                LootEntry.of("minecraft:golden_helmet").damage([0.2, 0.8]).withWeight(3)
            )
            pool.rolls([1, 2])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_sword").withWeight(6).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_axe").withWeight(6).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_knife").withWeight(3).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_sword[wayfarer:upgrade_count=1]").withWeight(4).damage([0.1, 0.4])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_axe[wayfarer:upgrade_count=1]").withWeight(4).damage([0.1, 0.4])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_knife[wayfarer:upgrade_count=1]").withWeight(2).damage([0.1, 0.4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:bow").withWeight(10).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:shield").withWeight(7).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("shieldexp:golden_shield").withWeight(3).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("supplementaries:quiver").withWeight(5)
            )
            pool.addEntry(
                LootEntry.of("minecraft:chainmail_helmet").damage([0.1, 0.6]).withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("minecraft:chainmail_chestplate").damage([0.1, 0.6]).withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("minecraft:chainmail_leggings").damage([0.1, 0.6]).withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("minecraft:chainmail_boots").damage([0.1, 0.6]).withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("minecraft:chainmail_helmet[wayfarer:upgrade_count=1]").damage([0.1, 0.4]).withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:chainmail_chestplate[wayfarer:upgrade_count=1]").damage([0.1, 0.4]).withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:chainmail_leggings[wayfarer:upgrade_count=1]").damage([0.1, 0.4]).withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:chainmail_boots[wayfarer:upgrade_count=1]").damage([0.1, 0.4]).withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:leather_helmet[wayfarer:upgrade_count=1]").damage([0.1, 0.6]).withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:leather_chestplate[wayfarer:upgrade_count=1]").damage([0.1, 0.6]).withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:leather_leggings[wayfarer:upgrade_count=1]").damage([0.1, 0.6]).withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:leather_boots[wayfarer:upgrade_count=1]").damage([0.1, 0.6]).withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:leather_helmet[wayfarer:upgrade_count=2]").damage([0.1, 0.4]).withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:leather_chestplate[wayfarer:upgrade_count=2]").damage([0.1, 0.4]).withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:leather_leggings[wayfarer:upgrade_count=2]").damage([0.1, 0.4]).withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:leather_boots[wayfarer:upgrade_count=2]").damage([0.1, 0.4]).withWeight(1)
            )
            pool.addEntry(
                LootEntry.reference("wayfarer:medium_rings").withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("newworld:illager_tome").withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("newworld:tombstone").withWeight(8)
            )
            pool.addEntry(
                LootEntry.of("nomansland:warding_effigy").withWeight(8)
            )
        })

    event.create("wayfarer:high_grave")
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("wayfarer:cobweb_alt").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("minecraft:rotten_flesh").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:bone").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("nomansland:raw_grub").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:skeleton_skull").withWeight(1)
            )
            pool.rolls([1, 3])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:emerald").withWeight(15).setCount([3, 5])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_ingot").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_nugget").withWeight(10).setCount([6, 12])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:silver_nugget").withWeight(7).setCount([5, 10])
            )
            pool.addEntry(
                LootEntry.of("minecraft:diamond").withWeight(3)
            )
            pool.addEntry(
                LootEntry.of("supplementaries:goblet").withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("minecraft:golden_helmet").damage([0.2, 0.8]).withWeight(2)
            )
            pool.rolls([2, 3])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_sword[wayfarer:upgrade_count=1]").withWeight(6).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_axe[wayfarer:upgrade_count=1]").withWeight(6).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_knife[wayfarer:upgrade_count=1]").withWeight(3).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_sword[wayfarer:upgrade_count=2]").withWeight(4).damage([0.1, 0.4])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_axe[wayfarer:upgrade_count=2]").withWeight(4).damage([0.1, 0.4])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_knife[wayfarer:upgrade_count=2]").withWeight(2).damage([0.1, 0.4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:crossbow").withWeight(10).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("shieldexp:golden_shield").withWeight(7).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("shieldexp:iron_shield").withWeight(3).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("supplementaries:quiver").withWeight(5)
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_helmet[wayfarer:upgrade_count=1]").withWeight(6).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_chestplate[wayfarer:upgrade_count=1]").withWeight(6).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_leggings[wayfarer:upgrade_count=1]").withWeight(6).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_boots[wayfarer:upgrade_count=1]").withWeight(6).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_helmet[wayfarer:upgrade_count=2]").withWeight(4).damage([0.1, 0.4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_chestplate[wayfarer:upgrade_count=2]").withWeight(4).damage([0.1, 0.4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_leggings[wayfarer:upgrade_count=2]").withWeight(4).damage([0.1, 0.4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_boots[wayfarer:upgrade_count=2]").withWeight(4).damage([0.1, 0.4])
            )
            pool.addEntry(
                LootEntry.reference("wayfarer:high_rings").withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("newworld:illager_tome").withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("newworld:tombstone").withWeight(8)
            )
            pool.addEntry(
                LootEntry.of("nomansland:warding_effigy").withWeight(8)
            )
            pool.rolls([1, 2])
        })

//rings
    event.create("wayfarer:medium_rings")
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("wayfarer:rusted_iron_ring").withWeight(25).damage([0.2, 0.8])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:dull_iron_ring").withWeight(25).damage([0.2, 0.8])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:bulwark_ring").withWeight(10).damage([0.2, 0.8])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:fireward_ring").withWeight(10).damage([0.2, 0.8])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:spellward_ring").withWeight(10).damage([0.2, 0.8])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ailward_ring").withWeight(10).damage([0.2, 0.8])
            )
            //pool.addEntry(
            //    LootEntry.of("wayfarer:sparkward_ring").withWeight(10).damage([0.2, 0.8])
            //)
            pool.addEntry(
                LootEntry.of("wayfarer:ring_of_the_afflicted").withWeight(10).damage([0.2, 0.8])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ring_of_warmth").withWeight(5).damage([0.2, 0.8])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ring_of_the_rat").withWeight(5).damage([0.2, 0.8])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:silvercat_ring").withWeight(5).damage([0.2, 0.8])
            )
        })

    event.create("wayfarer:high_rings")
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("wayfarer:rusted_iron_ring").withWeight(5).damage([0.2, 0.8])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:dull_iron_ring").withWeight(5).damage([0.2, 0.8])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:bulwark_ring").withWeight(15).damage([0.2, 0.8])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:fireward_ring").withWeight(15).damage([0.2, 0.8])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:spellward_ring").withWeight(15).damage([0.2, 0.8])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ailward_ring").withWeight(15).damage([0.2, 0.8])
            )
            //pool.addEntry(
            //    LootEntry.of("wayfarer:sparkward_ring").withWeight(15).damage([0.2, 0.8])
            //)
            pool.addEntry(
                LootEntry.of("wayfarer:ring_of_the_afflicted").withWeight(15).damage([0.2, 0.8])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ring_of_warmth").withWeight(15).damage([0.2, 0.8])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ring_of_the_rat").withWeight(15).damage([0.2, 0.8])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:silvercat_ring").withWeight(15).damage([0.2, 0.8])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ring_of_silence").withWeight(95).when(c => c.matchStructure("minecraft:ancient_city")).damage([0.2, 0.8])
            )
        })

    event.create("wayfarer:nether_rings")
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("wayfarer:bulwark_ring").withWeight(15).damage([0.2, 0.8])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:fireward_ring").withWeight(15).damage([0.2, 0.8])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:spellward_ring").withWeight(15).damage([0.2, 0.8])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ailward_ring").withWeight(15).damage([0.2, 0.8])
            )
            //pool.addEntry(
            //    LootEntry.of("wayfarer:sparkward_ring").withWeight(15).damage([0.2, 0.8])
            //)
            pool.addEntry(
                LootEntry.of("wayfarer:ring_of_the_afflicted").withWeight(15).damage([0.2, 0.8])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:mercury_gemstone_ring").withWeight(45).when(c => c.matchStructure(["minecraft:fortress", "nova_structures:nether_keep"])).damage([0.2, 0.8])
            )
        })

//pot
    event.create("wayfarer:basic_pot")
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("nomansland:raw_grub").withWeight(3).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:clay_ball").withWeight(10).setCount([4, 12])
            )
            pool.addEntry(
                LootEntry.of("minecraft:charcoal").withWeight(10).setCount([3, 5])
            )
            pool.addEntry(
                LootEntry.of("farmersdelight:straw").withWeight(10).setCount([3, 5])
            )
            pool.addEntry(
                LootEntry.of("minecraft:flint").withWeight(5).setCount([3, 5])
            )
            pool.addEntry(
                LootEntry.of("supplementaries:ash").withWeight(5).setCount([3, 5])
            )
            pool.addEntry(
                LootEntry.of("nomansland:trail_mix").withWeight(5).setCount([3, 5])
            )
            pool.addEntry(
                LootEntry.of("create:wheat_flour").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.empty().withWeight(15)
            )
        })

    event.create("wayfarer:medium_pot")
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("wayfarer:silverfish_eggs").withWeight(5).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("nomansland:raw_grub").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:coal").withWeight(15).setCount([3, 5])
            )
            pool.addEntry(
                LootEntry.of("minecraft:clay_ball").withWeight(10).setCount([8, 20])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gunpowder").withWeight(10).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("supplementaries:ash").withWeight(10).setCount([3, 5])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:bone_ash").withWeight(5).setCount([3, 5])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:wax").withWeight(5).setCount([2, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:slime_ball").withWeight(5).setCount([2, 3])
            )
            pool.addEntry(
                LootEntry.of("nomansland:resin").withWeight(5).setCount([2, 3])
            )
            pool.addEntry(
                LootEntry.of("nomansland:trail_mix").withWeight(15).setCount([4, 7])
            )
            pool.addEntry(
                LootEntry.of("create:wheat_flour").withWeight(15).setCount([4, 7])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_nugget").withWeight(10).setCount([4, 10])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:silver_nugget").withWeight(5).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.empty().withWeight(10)
            )
        })

    event.create("wayfarer:seed_pot")
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:wheat_seeds").withWeight(20).setCount([5, 10])
            )
            pool.addEntry(
                LootEntry.of("minecraft:beetroot_seeds").withWeight(10).setCount([5, 10])
            )
            pool.addEntry(
                LootEntry.of("minecraft:pumpkin_seeds").withWeight(10).setCount([5, 10])
            )
            pool.addEntry(
                LootEntry.of("farmersdelight:cabbage_seeds").withWeight(10).setCount([5, 10])
            )
            pool.addEntry(
                LootEntry.of("farmersdelight:tomato_seeds").withWeight(5).setCount([5, 10])
            )
            pool.addEntry(
                LootEntry.of("snowyspirit:ginger_flower").withWeight(5).setCount([5, 10])
            )
            pool.addEntry(
                LootEntry.of("supplementaries:flax_seeds").withWeight(5).setCount([5, 10])
            )
            pool.addEntry(
                LootEntry.of("brewinandchewin:corn_kernels").withWeight(5).setCount([5, 10])
            )
            pool.addEntry(
                LootEntry.of("nomansland:trail_mix").withWeight(20).setCount([5, 10])
            )
            pool.addEntry(
                LootEntry.of("create:wheat_flour").withWeight(20).setCount([5, 10])
            )
            pool.addEntry(
                LootEntry.of("minecraft:bone_meal").withWeight(10).setCount([5, 10])
            )
            pool.addEntry(
                LootEntry.empty().withWeight(15)
            )
        })

//discs
    event.create("wayfarer:surface_discs")
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:music_disc_far").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("minecraft:music_disc_strad").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("minecraft:music_disc_wait").withWeight(10)
            )
            pool.when(conditions => {
                conditions.randomChance(0.66)
            })
        })

    event.create("wayfarer:dungeon_discs")
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:music_disc_cat").withWeight(12)
            )
            pool.addEntry(
                LootEntry.of("minecraft:music_disc_13").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("minecraft:music_disc_11").withWeight(2)
            )
        })

    event.create("wayfarer:stronghold_discs")
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:music_disc_otherside").withWeight(14)
            )
            pool.addEntry(
                LootEntry.of("minecraft:music_disc_mall").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("minecraft:music_disc_ward").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("minecraft:music_disc_blocks").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("minecraft:music_disc_cat").withWeight(6)
            )
        })

//designs
    event.create("wayfarer:dungeon_designs")
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("vanity:design[vanity:design=\"vanity_aesthetic_armory:polearm\", minecraft:item_name=\"'Polearm Design'\"]").withWeight(8)
            )
            pool.addEntry(
                LootEntry.of("vanity:design[vanity:design=\"vanity_aesthetic_armory:blacksmithing\", minecraft:item_name=\"'Blacksmithing Design'\"]").withWeight(8)
            )
            pool.addEntry(
                LootEntry.of("vanity:design[vanity:design=\"vanity_deep_forged:deep_forged\", minecraft:item_name=\"'Deep Forged Design'\"]").withWeight(8)
            )
        })

    event.create("wayfarer:stronghold_designs")
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("vanity:design[vanity:design=\"vanity_aesthetic_armory:polearm\", minecraft:item_name=\"'Polearm Design'\"]").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("vanity:design[vanity:design=\"vanity_aesthetic_armory:blacksmithing\", minecraft:item_name=\"'Blacksmithing Design'\"]").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("vanity:design[vanity:design=\"vanity_colossal_weapons:heavy_blacksmithing\", minecraft:item_name=\"'Heavy Blacksmithing Design'\"]").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("vanity:design[vanity:design=\"vanity_aesthetic_armory:fine_swordsmithing\", minecraft:item_name=\"'Fine Swordsmithing Design'\"]").withWeight(10)
            )
        })

//misc
    event.create("wayfarer:empty")
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:cobweb").setCount([3, 6])
            )
        })
        
    event.create("wayfarer:fear")
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:rotten_flesh").setCount([8, 12])
            )
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("nomansland:raw_grub").setCount([4, 8])
            )
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("nomansland:trinket")
            )
        })
})