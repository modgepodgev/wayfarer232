LootJS.lootTables(event => {
//surface ruins
    event.getLootTable("nova_structures:chests/dungeon_1")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.alternative(
                    LootEntry.reference("wayfarer:basic_materials").when(c => c.randomChance(0.4)),//40%
                    LootEntry.reference("wayfarer:basic_food").when(c => c.randomChance(0.66)),//40%
                    LootEntry.reference("wayfarer:basic_mine").when(c => c.randomChance(0.5)),//10%
                    LootEntry.reference("wayfarer:basic_potions").when(c => c.randomChance(0.5)),//5%
                    LootEntry.reference("wayfarer:empty")//5%
                )
            )
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("wayfarer:surface_discs")
            )
            pool.when(conditions => {
                conditions.randomChance(0.05)
            })
        })

    event.getLootTable("nova_structures:chests/dungeon_2")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("nova_structures:chests/dungeon_1")
            )
        })

    event.getLootTable("nova_structures:chests/dungeon_3")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("nova_structures:chests/dungeon_1")
            )
        })

    event.getLootTable("nova_structures:chests/dungeon_4")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("nova_structures:chests/dungeon_1")
            )
        })

    event.getLootTable("nova_structures:chests/dungeon_5")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("nova_structures:chests/dungeon_1")
            )
        })

    event.getLootTable("nova_structures:chests/dungeon_6")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("nova_structures:chests/dungeon_1")
            )
        })

    event.getLootTable("nova_structures:chests/dungeon_7")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("nova_structures:chests/dungeon_1")
            )
        })

    event.getLootTable("minecraft:chests/village/village_armorer")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("nova_structures:chests/dungeon_1")
            )
        })

    event.getLootTable("minecraft:chests/village/village_toolsmith")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("nova_structures:chests/dungeon_1")
            )
        })

    event.getLootTable("minecraft:chests/village/village_weaponsmith")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("nova_structures:chests/dungeon_1")
            )
        })

    event.getLootTable("minecraft:chests/village/village_butcher")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("nova_structures:chests/dungeon_1")
            )
        })

    event.getLootTable("minecraft:chests/village/village_fisher")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("nova_structures:chests/dungeon_1")
            )
        })

    event.getLootTable("minecraft:chests/village/village_cartographer")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("nova_structures:chests/dungeon_1")
            )
        })

    event.getLootTable("minecraft:chests/village/village_fletcher")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("nova_structures:chests/dungeon_1")
            )
        })

    event.getLootTable("minecraft:chests/village/village_mason")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("nova_structures:chests/dungeon_1")
            )
        })

    event.getLootTable("minecraft:chests/village/village_shepherd")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("nova_structures:chests/dungeon_1")
            )
        })

    event.getLootTable("minecraft:chests/village/village_tannery")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("nova_structures:chests/dungeon_1")
            )
        })

    event.getLootTable("minecraft:chests/village/village_temple")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("nova_structures:chests/dungeon_1")
            )
        })

    event.getLootTable("minecraft:chests/village/village_desert_house")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("nova_structures:chests/dungeon_1")
            )
        })

    event.getLootTable("minecraft:chests/village/village_plains_house")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("nova_structures:chests/dungeon_1")
            )
        })

    event.getLootTable("minecraft:chests/village/village_savanna_house")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("nova_structures:chests/dungeon_1")
            )
        })

    event.getLootTable("minecraft:chests/village/village_snowy_house")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("nova_structures:chests/dungeon_1")
            )
        })

    event.getLootTable("minecraft:chests/village/village_taiga_house")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("nova_structures:chests/dungeon_1")
            )
        })

    event.getLootTable("nova_structures:pots/pot_wild_ruin")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.alternative(
                    LootEntry.reference("wayfarer:basic_pot").when(c => c.randomChance(0.9)),
                    LootEntry.reference("wayfarer:seed_pot")
                )
            )
        })

    event.getLootTable("nova_structures:pots/pot_generic_ruin")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.alternative(
                    LootEntry.reference("wayfarer:basic_pot").when(c => c.randomChance(0.9)),
                    LootEntry.reference("wayfarer:seed_pot")
                )
            )
        })

    event.getLootTable("nova_structures:pots/pot_basic")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.alternative(
                    LootEntry.reference("wayfarer:basic_pot").when(c => c.randomChance(0.9)),
                    LootEntry.reference("wayfarer:seed_pot")
                )
            )
        })

    event.getLootTable("minecraft:archaelogy/ruins")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("nomansland:pebbles").withWeight(25)
            )
            pool.addEntry(
                LootEntry.of("minecraft:poisonous_potato").withWeight(3)
            )
            pool.addEntry(
                LootEntry.of("minecraft:glass_bottle").withWeight(3)
            )
            pool.addEntry(
                LootEntry.of("minecraft:bowl").withWeight(3)
            )
            pool.addEntry(
                LootEntry.of("nomansland:raw_grub").withWeight(3)
            )
            pool.addEntry(
                LootEntry.of("minecraft:arrow").withWeight(15)
            )
            pool.addEntry(
                LootEntry.of("caverns_and_chasms:kunai").withWeight(3)
            )
            pool.addEntry(
                LootEntry.of("minecraft:flint").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("minecraft:bone").withWeight(15)
            )
            pool.addEntry(
                LootEntry.of("minecraft:skeleton_skull").withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("minecraft:charcoal").withWeight(15)
            )
            pool.addEntry(
                LootEntry.of("minecraft:raw_copper").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("wayfarer:raw_tin").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_nugget").withWeight(15)
            )
            pool.addEntry(
                LootEntry.of("minecraft:emerald").withWeight(15)
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ingot_mould").withWeight(10).damage([0.2, 0.8])
            )
            pool.addEntry(
                LootEntry.of("minecraft:flint_and_steel").withWeight(4).damage([0.05, 0.15])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_sword").withWeight(2).damage([0.05, 0.15])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_axe").withWeight(2).damage([0.05, 0.15])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_knife").withWeight(1).damage([0.05, 0.15])
            )
            pool.addEntry(
                LootEntry.of("minecraft:bow").withWeight(3).damage([0.05, 0.15])
            )
            pool.addEntry(
                LootEntry.of("shieldexp:wooden_shield").withWeight(3).damage([0.2, 0.6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:shield").withWeight(2).damage([0.05, 0.15])
            )
            pool.addEntry(
                LootEntry.of("create:peculiar_bell").withWeight(4)
            )
            pool.addEntry(
                LootEntry.of("wayfarer:antique_grandbell").withWeight(2)
            )
        })

//illagers
    event.getLootTable("nova_structures:chests/illager_camp")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:arrow").withWeight(20).setCount([4, 16])
            )
            pool.addEntry(
                LootEntry.of("minecraft:feather").withWeight(10).setCount([3, 5])
            )
            pool.addEntry(
                LootEntry.of("minecraft:stick").withWeight(10).setCount([3, 5])
            )
            pool.addEntry(
                LootEntry.of("minecraft:flint").withWeight(10).setCount([3, 5])
            )
            pool.addEntry(
                LootEntry.of("minecraft:string").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:tripwire_hook").withWeight(5).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:dark_oak_sapling").withWeight(5).setCount([5, 7])
            )
            pool.addEntry(
                LootEntry.of("minecraft:map").withWeight(5).setCount([1, 3])
            )
            pool.rolls([2, 4])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:apple").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:bread").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("nomansland:trail_mix").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("nomansland:bandage").withWeight(10).setCount([2, 4])
            )
            pool.rolls([2, 3])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:emerald").withWeight(15).setCount([3, 5])
            )
            pool.addEntry(
                LootEntry.of("minecraft:crossbow").damage([0.1, 0.6]).withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("supplementaries:quiver").withWeight(5)
            )
            pool.addEntry(
                LootEntry.of("minecraft:saddle").withWeight(5)
            )
            pool.addEntry(
                LootEntry.of("horseman:copper_horn").withWeight(2).jsonFunction({
                    "function": "minecraft:set_instrument",
                    "options": "#minecraft:goat_horns"
                })
            )
            pool.addEntry(
                LootEntry.of("wayfarer:allay_calling_bell").withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:map").jsonFunction({
                    "function": "minecraft:exploration_map",
                    "destination": "pillager_outpost",
                    "decoration": "mansion",
                    "skip_existing_chunks": false
                }).setName("Outpost Map").withWeight(5)
            )
            pool.rolls([1, 2])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:music_disc_stal").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("minecraft:music_disc_mellohi").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("minecraft:goat_horn[minecraft:instrument=seek_goat_horn]").withWeight(20)
            )
            pool.when(conditions => {
                conditions.randomChance(0.2)
            })
        })

    event.getLootTable("nova_structures:chests/badland_miner_outpost_towers")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:string").withWeight(10).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:leather").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:raw_copper").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:raw_tin").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:raw_iron").withWeight(5).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:dark_oak_sapling").withWeight(5).setCount([5, 7])
            )
            pool.addEntry(
                LootEntry.of("minecraft:tripwire_hook").withWeight(5).setCount([1, 2])
            )
            pool.rolls([2, 3])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:arrow").withWeight(20).setCount([6, 20])
            )
            pool.addEntry(
                LootEntry.of("nomansland:bandage").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("farmersdelight:rope").withWeight(10).setCount([5, 10])
            )
            pool.addEntry(
                LootEntry.of("nomansland:wooden_scaffolding").withWeight(10).setCount([5, 10])
            )
            pool.addEntry(
                LootEntry.of("minecraft:map").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:apple").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:bread").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("nomansland:trail_mix").withWeight(5).setCount([2, 4])
            )
            pool.rolls([2, 3])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:emerald").withWeight(20).setCount([4, 8])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_nugget").withWeight(10).setCount([6, 12])
            )
            pool.addEntry(
                LootEntry.of("minecraft:crossbow").damage([0.1, 0.6]).withWeight(3)
            )
            pool.addEntry(
                LootEntry.of("supplementaries:quiver").withWeight(2)
            )
        })

    event.getLootTable("nova_structures:chests/illager_hideout_lesser_tresure")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("nova_structures:chests/badland_miner_outpost_towers")
            )
        })

    event.getLootTable("nova_structures:chests/pillager_outpost_treasure")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:arrow").withWeight(10).setCount([10, 24])
            )
            pool.addEntry(
                LootEntry.of("nomansland:firebomb").withWeight(5).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:strength").withWeight(10).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:healing").withWeight(5).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:regeneration").withWeight(5).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("nomansland:bandage").withWeight(10).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("nomansland:antidote_bandage").withWeight(5).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("nomansland:medicinal_bandage").withWeight(5).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:golden_apple").withWeight(5)
            )
            pool.rolls([2, 3])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:emerald").withWeight(20).setCount([6, 12])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_ingot").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_nugget").withWeight(5).setCount([6, 12])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:silver_nugget").withWeight(7).setCount([5, 10])
            )
            pool.addEntry(
                LootEntry.of("minecraft:diamond").withWeight(3)
            )
            pool.rolls([2, 3])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:crossbow").damage([0.6, 0.8]).withWeight(8)
            )
            pool.addEntry(
                LootEntry.of("horseman:copper_horn").withWeight(8).jsonFunction({
                    "function": "minecraft:set_instrument",
                    "options": "#minecraft:goat_horns"
                })
            )
            pool.addEntry(
                LootEntry.of("wayfarer:allay_calling_bell").withWeight(8)
            )
            pool.addEntry(
                LootEntry.of("minecraft:ominous_bottle").withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("minecraft:ominous_bottle[minecraft:ominous_bottle_amplifier=1]").withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("minecraft:ominous_bottle[minecraft:ominous_bottle_amplifier=2]").withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("supplementaries:quiver").withWeight(8)
            )
            pool.addEntry(
                LootEntry.of("minecraft:saddle").withWeight(8)
            )
            pool.addEntry(
                LootEntry.of("minecraft:spyglass").withWeight(4)
            )
            pool.addEntry(
                LootEntry.reference("wayfarer:medium_rings").withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("minecraft:map").jsonFunction({
                    "function": "minecraft:exploration_map",
                    "destination": "on_woodland_explorer_maps",
                    "decoration": "mansion",
                    "skip_existing_chunks": false
                }).setName("Mansion Map").withWeight(1)
            )
            pool.rolls([2, 3])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:music_disc_stal").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("minecraft:music_disc_mellohi").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("minecraft:goat_horn[minecraft:instrument=seek_goat_horn]").withWeight(20)
            )
            pool.when(conditions => {
                conditions.randomChance(0.5)
            })
        })

    event.getLootTable("nova_structures:chests/pillager_outpost_kitchen")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.alternative(
                    LootEntry.reference("wayfarer:wine").when(c => c.randomChance(0.4)),
                    LootEntry.reference("wayfarer:inhabited_food")
                )
            )
        })

    event.getLootTable("nova_structures:pots/pot_illager_camp")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.alternative(
                    LootEntry.reference("wayfarer:basic_pot").when(c => c.randomChance(0.8)),
                    LootEntry.reference("wayfarer:seed_pot")
                )
            )
        })

    event.getLootTable("nova_structures:pots/pot_pillager_outpost")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.alternative(
                    LootEntry.reference("wayfarer:basic_pot").when(c => c.randomChance(0.8)),
                    LootEntry.reference("wayfarer:seed_pot")
                )
            )
        })

//witch hut
    event.getLootTable("nova_structures:chests/mangrove_witchhud")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("wayfarer:basic_potions")
            )
        })

    event.getLootTable("minecraft:chests/village/village_swamp_house")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.alternative(
                    LootEntry.reference("wayfarer:basic_potions").when(c => c.randomChance(0.5)),
                    LootEntry.reference("nova_structures:chests/dungeon_1")
                )
            )
        })

//shipwreck
    event.getLootTable("minecraft:chests/shipwreck_treasure")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:seagrass").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:kelp").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("supplementaries:barnacles").withWeight(10).setCount([2, 4])
            )
            pool.rolls([1, 2])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:emerald").withWeight(15).setCount([3, 5])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_ingot").withWeight(10).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_nugget").withWeight(20).setCount([6, 12])
            )
            pool.addEntry(
                LootEntry.of("minecraft:diamond").withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("wayfarer:silver_nugget").withWeight(3).setCount([3, 6])
            )
            pool.rolls([1, 2])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:spyglass").withWeight(20)
            )
            pool.addEntry(
                LootEntry.of("minecraft:golden_apple").withWeight(20)
            )
            pool.addEntry(
                LootEntry.of("nomansland:warding_effigy").withWeight(15)
            )
            pool.addEntry(
                LootEntry.of("brewinandchewin:old_wine").withWeight(10).jsonFunction({
                    function: "brewinandchewin:randomise_old_wine"})
            )
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:music_disc_creator").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("supplementaries:globe").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("supplementaries:hourglass").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("supplementaries:goblet").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("minecraft:skull_banner_pattern").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("create:peculiar_bell").withWeight(10)
            )
            pool.rolls([1, 2])
        })

    event.getLootTable("minecraft:chests/shipwreck_map")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:seagrass").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:kelp").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("supplementaries:barnacles").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:water").withWeight(10).setCount([1, 3])
            )
            pool.rolls([1, 2])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:map").withWeight(15).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:scribing_tools").withWeight(10).damage([0.2, 0.8])
            )
            pool.addEntry(
                LootEntry.of("minecraft:compass").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("supplementaries:antique_ink").withWeight(5)
            )
            pool.addEntry(
                LootEntry.of("minecraft:emerald").withWeight(15).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_nugget").withWeight(5).setCount([4, 10])
            )
            pool.rolls([2, 3])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:map").jsonFunction({
                    "function": "minecraft:exploration_map",
                    "destination": "on_treasure_maps",
                    "decoration": "red_x",
                    "skip_existing_chunks": false
                }).setName("Buried Treasure Map").withWeight(15)
            )
            pool.addEntry(
                LootEntry.of("minecraft:map").jsonFunction({
                    "function": "minecraft:exploration_map",
                    "destination": "on_ocean_explorer_maps",
                    "decoration": "monument",
                    "skip_existing_chunks": false
                }).setName("Ocean Monument Map").withWeight(5)
            )
        })

    event.getLootTable("minecraft:chests/shipwreck_supply")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:rotten_flesh").withWeight(15).setCount([2, 6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:bone").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:seagrass").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:kelp").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("supplementaries:barnacles").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:poisonous_potato").withWeight(10).setCount([2, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:water").withWeight(10).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:bowl").withWeight(10).setCount([1, 3])
            )
            pool.rolls([2, 3])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("nomansland:hardtack").withWeight(20).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("farmersdelight:rope").withWeight(15).setCount([5, 10])
            )
            pool.addEntry(
                LootEntry.of("minecraft:string").withWeight(10).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:stick").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("nomansland:bandage").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:fishing_rod").withWeight(15).damage([0.2, 0.8])
            )
            pool.addEntry(
                LootEntry.of("minecraft:water_bucket").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("minecraft:tropical_fish_bucket").withWeight(5)
            )
            pool.rolls([2, 4])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:pumpkin_seeds").withWeight(10).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:melon_seeds").withWeight(10).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("farmersdelight:tomato_seeds").withWeight(10).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("farmersdelight:rice").withWeight(10).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("snowyspirit:ginger_flower").withWeight(10).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:cocoa_beans").withWeight(10).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("supplementaries:flax_seeds").withWeight(10).setCount([3, 6])
            )
            pool.rolls([2, 3])
        })

//buried treasure
    event.getLootTable("minecraft:chests/buried_treasure")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:sand").withWeight(10).setCount([3, 6])
            )
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:emerald").withWeight(15).setCount([4, 8])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_ingot").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_nugget").withWeight(20).setCount([6, 12])
            )
            pool.addEntry(
                LootEntry.of("minecraft:diamond").withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("wayfarer:silver_nugget").withWeight(3).setCount([5, 10])
            )
            pool.rolls([2, 3])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:prismarine_shard").withWeight(15).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:prismarine_crystals").withWeight(15).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:heart_of_the_sea").withWeight(13)
            )
            pool.addEntry(
                LootEntry.of("minecraft:nautilus_shell").withWeight(7).setCount([2, 6])
            )
            pool.addEntry(
                LootEntry.of("brewinandchewin:old_wine").withWeight(10).jsonFunction({
                    function: "brewinandchewin:randomise_old_wine"})
            )
            pool.rolls([2, 3])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:golden_apple").withWeight(25).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:enchanted_golden_apple").withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("nomansland:warding_effigy").withWeight(25).setCount([1, 2])
            )
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:music_disc_creator_music_box").withWeight(10)
            )
            pool.when(conditions => {
                conditions.randomChance(0.2)
            })
        })

//ocean ruin
    event.getLootTable("minecraft:chests/underwater_ruin_small")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:rotten_flesh").withWeight(5).setCount([2, 6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:bone").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:seagrass").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:kelp").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("supplementaries:barnacles").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:sand").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gravel").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:water").withWeight(5).setCount(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:bowl").withWeight(10).setCount([1, 3])
            )
            pool.rolls([2, 3])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:stick").withWeight(15).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:flint").withWeight(15).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:string").withWeight(10).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("farmersdelight:rope").withWeight(10).setCount([4, 8])
            )
            pool.addEntry(
                LootEntry.of("nomansland:wooden_scaffolding").withWeight(10).setCount([4, 8])
            )
            pool.addEntry(
                LootEntry.of("nomansland:bandage").withWeight(5).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:prismarine_shard").withWeight(5).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:prismarine_crystals").withWeight(5).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:raw_copper").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:raw_tin").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:fishing_rod").withWeight(3).damage([0.1, 0.6])
            )
            pool.rolls([2, 3])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:emerald").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_nugget").withWeight(10).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:nautilus_shell").withWeight(3).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:water_breathing").withWeight(5)
            )
        })

    event.getLootTable("minecraft:chests/underwater_ruin_big")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:rotten_flesh").withWeight(5).setCount([2, 6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:bone").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:seagrass").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:kelp").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("supplementaries:barnacles").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:sand").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gravel").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:water").withWeight(5)
            )
            pool.addEntry(
                LootEntry.of("minecraft:bowl").withWeight(10).setCount([1, 3])
            )
            pool.rolls([2, 3])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:stick").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:flint").withWeight(10).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:string").withWeight(5).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("farmersdelight:rope").withWeight(10).setCount([4, 8])
            )
            pool.addEntry(
                LootEntry.of("nomansland:wooden_scaffolding").withWeight(10).setCount([4, 8])
            )
            pool.addEntry(
                LootEntry.of("nomansland:bandage").withWeight(10).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:prismarine_shard").withWeight(10).setCount([4, 8])
            )
            pool.addEntry(
                LootEntry.of("minecraft:prismarine_crystals").withWeight(10).setCount([4, 8])
            )
            pool.addEntry(
                LootEntry.of("minecraft:raw_copper").withWeight(15).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:raw_tin").withWeight(15).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:fishing_rod").withWeight(5).damage([0.1, 0.6])
            )
            pool.rolls([2, 4])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:emerald").withWeight(10).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_nugget").withWeight(10).setCount([4, 10])
            )
            pool.addEntry(
                LootEntry.of("minecraft:nautilus_shell").withWeight(10).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:heart_of_the_sea").withWeight(5)
            )
            pool.addEntry(
                LootEntry.of("upgrade_aquatic:thrasher_tooth").withWeight(5)
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:water_breathing").withWeight(10).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:map").jsonFunction({
                    "function": "minecraft:exploration_map",
                    "destination": "conduit_ruin",
                    "decoration": "monument",
                    "skip_existing_chunks": false
                }).setName("Ocean Pilgrim Map").withWeight(5).when(c => c.matchStructure("minecraft:ocean_ruin"))
            )
            pool.addEntry(
                LootEntry.of("minecraft:map").jsonFunction({
                    "function": "minecraft:exploration_map",
                    "destination": "on_ocean_explorer_maps",
                    "decoration": "monument",
                    "skip_existing_chunks": false
                }).setName("Ocean Explorer Map").withWeight(5).when(c => c.matchStructure("nova_structures:conduit_ruin"))
            )
            pool.rolls([1, 2])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("upgrade_aquatic:disc_fragment_atlantis").withWeight(20).setCount([2, 4])
            )
            pool.when(conditions => {
                conditions.randomChance(0.33)
            })
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("vanity:design[vanity:design=\"vanity_deep_forged:glassteel_blade\", minecraft:item_name=\"'Glassteel Design'\"]").withWeight(8)
            )
            pool.when(conditions => {
                conditions.randomChance(0.1)
            })
        })

    event.getLootTable("nova_structures:chests/conduit_ruin/conduit_ruin_big")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("minecraft:chests/underwater_ruin_big")
            )
        })

    event.getLootTable("nova_structures:chests/conduit_ruin/conduit_ruin_main")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("minecraft:chests/underwater_ruin_big")
            )
        })

    event.getLootTable("nova_structures:chests/conduit_ruin/conduit_ruin_small")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("minecraft:chests/underwater_ruin_small")
            )
        })

    event.getLootTable("minecraft:archaeology/ocean_ruin_cold")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("nomansland:pebbles").withWeight(15)
            )
            pool.addEntry(
                LootEntry.of("nomansland:seashells").withWeight(15)
            )
            pool.addEntry(
                LootEntry.of("minecraft:bowl").withWeight(3)
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_nugget").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("minecraft:emerald").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("minecraft:prismarine_shard").withWeight(5)
            )
            pool.addEntry(
                LootEntry.of("minecraft:prismarine_crystals").withWeight(5)
            )
            pool.addEntry(
                LootEntry.of("nomansland:warding_effigy").withWeight(5)
            )
            pool.addEntry(
                LootEntry.of("minecraft:nautilus_shell").withWeight(3)
            )
            pool.addEntry(
                LootEntry.of("upgrade_aquatic:thrasher_tooth").withWeight(3)
            )
            pool.addEntry(
                LootEntry.of("upgrade_aquatic:disc_fragment_atlantis").withWeight(4)
            )
            pool.addEntry(
                LootEntry.of("minecraft:angler_pottery_sherd").withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("minecraft:explorer_pottery_sherd").withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("minecraft:brewer_pottery_sherd").withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("minecraft:howl_pottery_sherd").withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("upgrade_aquatic:predator_pottery_sherd").withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("caverns_and_chasms:cast_pottery_sherd").withWeight(2)
            )
        })

    event.getLootTable("minecraft:archaeology/ocean_ruin_warm")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("nomansland:pebbles").withWeight(15)
            )
            pool.addEntry(
                LootEntry.of("nomansland:seashells").withWeight(15)
            )
            pool.addEntry(
                LootEntry.of("minecraft:bowl").withWeight(3)
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_nugget").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("minecraft:emerald").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("minecraft:prismarine_shard").withWeight(5)
            )
            pool.addEntry(
                LootEntry.of("minecraft:prismarine_crystals").withWeight(5)
            )
            pool.addEntry(
                LootEntry.of("nomansland:warding_effigy").withWeight(5)
            )
            pool.addEntry(
                LootEntry.of("minecraft:nautilus_shell").withWeight(3)
            )
            pool.addEntry(
                LootEntry.of("minecraft:sniffer_egg").withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("upgrade_aquatic:disc_fragment_atlantis").withWeight(4)
            )
            pool.addEntry(
                LootEntry.of("minecraft:snort_pottery_sherd").withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("minecraft:shelter_pottery_sherd").withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("minecraft:angler_pottery_sherd").withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("minecraft:explorer_pottery_sherd").withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("minecraft:brewer_pottery_sherd").withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("caverns_and_chasms:cast_pottery_sherd").withWeight(2)
            )
        })

    event.getLootTable("nova_structures:archaelogy/conduit_ruin")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("minecraft:archaeology/ocean_ruin_cold")
            )
        })

//desert pyramid
    event.getLootTable("minecraft:chests/desert_pyramid")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:sand").withWeight(15).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:cobweb").withWeight(15).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:rotten_flesh").withWeight(5).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:bone").withWeight(20).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:string").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gunpowder").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:paper").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:leather").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("nomansland:bandage").withWeight(15).setCount([3, 6])
            )
            pool.rolls([2, 4])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:gold_ingot").withWeight(15).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_nugget").withWeight(10).setCount([6, 12])
            )
            pool.addEntry(
                LootEntry.of("minecraft:emerald").withWeight(15).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:lapis_lazuli").withWeight(10).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:diamond").withWeight(5)
            )
            pool.rolls([1, 2])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_sword").withWeight(2).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_axe").withWeight(2).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_knife").withWeight(2).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:golden_apple").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("nomansland:warding_effigy").withWeight(5)
            )
            pool.addEntry(
                LootEntry.of("minecraft:saddle").withWeight(5)
            )
            pool.rolls([1, 2])
        })

    event.getLootTable("minecraft:archaeology/desert_pyramid")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:stick").withWeight(5)
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_nugget").withWeight(15)
            )
            pool.addEntry(
                LootEntry.of("minecraft:emerald").withWeight(15)
            )
            pool.addEntry(
                LootEntry.of("minecraft:lapis_lazuli").withWeight(15)
            )
            pool.addEntry(
                LootEntry.of("minecraft:scrape_pottery_sherd").withWeight(3)
            )
            pool.addEntry(
                LootEntry.of("minecraft:blade_pottery_sherd").withWeight(3)
            )
            pool.addEntry(
                LootEntry.of("minecraft:skull_pottery_sherd").withWeight(3)
            )
            pool.addEntry(
                LootEntry.of("minecraft:prize_pottery_sherd").withWeight(3)
            )
            pool.addEntry(
                LootEntry.of("minecraft:plenty_pottery_sherd").withWeight(3)
            )
            pool.addEntry(
                LootEntry.of("caverns_and_chasms:boom_pottery_sherd").withWeight(3)
            )
        })

//desert remnant
    event.getLootTable("nova_structures:archaelogy/desert_ruin_ruins")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:stick").withWeight(5)
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_nugget").withWeight(15)
            )
            pool.addEntry(
                LootEntry.of("minecraft:emerald").withWeight(15)
            )
            pool.addEntry(
                LootEntry.of("minecraft:lapis_lazuli").withWeight(15)
            )
            pool.addEntry(
                LootEntry.of("minecraft:scrape_pottery_sherd").withWeight(3)
            )
            pool.addEntry(
                LootEntry.of("minecraft:blade_pottery_sherd").withWeight(3)
            )
            pool.addEntry(
                LootEntry.of("minecraft:skull_pottery_sherd").withWeight(3)
            )
            pool.addEntry(
                LootEntry.of("minecraft:prize_pottery_sherd").withWeight(3)
            )
            pool.addEntry(
                LootEntry.of("minecraft:plenty_pottery_sherd").withWeight(3)
            )
            pool.addEntry(
                LootEntry.of("caverns_and_chasms:boom_pottery_sherd").withWeight(3)
            )
        })

    event.getLootTable("nova_structures:pots/pot_desert_ruin")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("supplementaries:ash").withWeight(5).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_nugget").withWeight(10).setCount([4, 10])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gunpowder").withWeight(10).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:sand").withWeight(5).setCount([1, 4])
            )
        })

    event.getLootTable("nova_structures:chests/desert_ruins/desert_ruin_lesser_treasure")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:sand").withWeight(15).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:rotten_flesh").withWeight(5).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:bone").withWeight(20).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:string").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gunpowder").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:paper").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:leather").withWeight(10).setCount([2, 4])
            )
            pool.rolls([2, 4])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:gold_ingot").withWeight(15).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_nugget").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:emerald").withWeight(15).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:lapis_lazuli").withWeight(10).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:diamond").withWeight(5)
            )
            pool.rolls([1, 2])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_sword").withWeight(2).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_axe").withWeight(2).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_knife").withWeight(2).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:golden_apple").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("nomansland:warding_effigy").withWeight(5)
            )
            pool.addEntry(
                LootEntry.of("minecraft:saddle").withWeight(5)
            )
            pool.rolls([1, 2])
        })

//jungle temple
    event.getLootTable("minecraft:chests/jungle_temple")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:vine").withWeight(15).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:cobweb").withWeight(15).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:rotten_flesh").withWeight(15).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:bone").withWeight(10).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:string").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gunpowder").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("nomansland:bandage").withWeight(5).setCount([1, 3])
            )
            pool.rolls([2, 4])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:gold_ingot").withWeight(15).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_nugget").withWeight(5).setCount([6, 12])
            )
            pool.addEntry(
                LootEntry.of("minecraft:emerald").withWeight(15).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:diamond").withWeight(5)
            )
            pool.rolls([1, 2])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:bamboo").withWeight(10).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:melon_seeds").withWeight(10).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:cocoa_beans").withWeight(10).setCount([3, 6])
            )
            pool.rolls([1, 2])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_sword").withWeight(3).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_axe").withWeight(3).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_knife").withWeight(3).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:golden_apple").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("nomansland:warding_effigy").withWeight(5)
            )
            pool.rolls(2)
        })

    //trail ruins
    event.getLootTable("minecraft:archaeology/trail_ruins_common")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("nomansland:pebbles").withWeight(30)
            )
            pool.addEntry(
                LootEntry.of("nomansland:seashells").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("minecraft:bowl").withWeight(3)
            )
            pool.addEntry(
                LootEntry.of("nomansland:raw_grub").withWeight(3)
            )
            pool.addEntry(
                LootEntry.of("minecraft:flint").withWeight(20)
            )
            pool.addEntry(
                LootEntry.of("minecraft:bone").withWeight(20)
            )
            pool.addEntry(
                LootEntry.of("minecraft:charcoal").withWeight(15)
            )
            pool.addEntry(
                LootEntry.of("minecraft:raw_copper").withWeight(15)
            )
            pool.addEntry(
                LootEntry.of("wayfarer:raw_tin").withWeight(15)
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_nugget").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("minecraft:emerald").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ingot_mould").withWeight(10).damage([0.2, 0.8])
            )
            pool.addEntry(
                LootEntry.of("nomansland:warding_effigy").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("minecraft:howl_pottery_sherd").withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("minecraft:sheaf_pottery_sherd").withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("minecraft:friend_pottery_sherd").withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("minecraft:arms_up_pottery_sherd").withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("minecraft:burn_pottery_sherd").withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("caverns_and_chasms:cast_pottery_sherd").withWeight(2)
            )
        })

    event.getLootTable("minecraft:archaeology/trail_ruins_rare")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("nomansland:pebbles").withWeight(15)
            )
            pool.addEntry(
                LootEntry.of("nomansland:seashells").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("minecraft:bowl").withWeight(3)
            )
            pool.addEntry(
                LootEntry.of("nomansland:raw_grub").withWeight(3)
            )
            pool.addEntry(
                LootEntry.of("minecraft:flint").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("minecraft:bone").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("minecraft:charcoal").withWeight(20)
            )
            pool.addEntry(
                LootEntry.of("minecraft:raw_copper").withWeight(20)
            )
            pool.addEntry(
                LootEntry.of("wayfarer:raw_tin").withWeight(20)
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_nugget").withWeight(15)
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_ingot").withWeight(3)
            )
            pool.addEntry(
                LootEntry.of("minecraft:emerald").withWeight(15)
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ingot_mould").withWeight(15).damage([0.2, 0.8])
            )
            pool.addEntry(
                LootEntry.of("nomansland:warding_effigy").withWeight(20)
            )
            pool.addEntry(
                LootEntry.of("minecraft:howl_pottery_sherd").withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:sheaf_pottery_sherd").withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:friend_pottery_sherd").withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:arms_up_pottery_sherd").withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:burn_pottery_sherd").withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("caverns_and_chasms:cast_pottery_sherd").withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:map").jsonFunction({
                    "function": "minecraft:exploration_map",
                    "destination": "nomansland:alchemist_ruins",
                    "decoration": "nomansland:alchemist_ruins",
                    "skip_existing_chunks": false
                }).setName("Ancestral Ruins Map").withWeight(15)
            )
        })

//ruined portal
    event.getLootTable("minecraft:chests/ruined_portal")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:netherrack").withWeight(15).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:magma_block").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:glass_bottle").withWeight(5).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:crying_obsidian").withWeight(5).setCount([2, 4])
            )
            pool.rolls([2, 3])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:gold_ingot").withWeight(20).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_nugget").withWeight(15).setCount([6, 12])
            )
            pool.addEntry(
                LootEntry.of("minecraft:glowstone_dust").withWeight(10).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:magma_cream").withWeight(5).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:rift_sediment").withWeight(15).setCount([2, 4])
            )
            pool.rolls([1, 2])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:flint_and_steel").withWeight(10).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:fire_charge").withWeight(15).setCount([3, 5])
            )
            pool.addEntry(
                LootEntry.of("minecraft:arrow").withWeight(15).setCount([5, 10])
            )
            pool.addEntry(
                LootEntry.of("minecraft:golden_helmet").withWeight(10).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:fire_resistance").withWeight(10)
            )
            pool.rolls([2, 3])
        })

//bunker and undead crypt
    event.getLootTable("nova_structures:chests/bunker_altar")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("nova_structures:chests/dungeon_1")
            )
        })

    event.getLootTable("nova_structures:chests/undead_crypts_grave")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.alternative(
                    LootEntry.reference("wayfarer:basic_grave").when(c => c.matchStructure("nova_structures:bunker")),
                    LootEntry.reference("wayfarer:medium_grave")
                )
            )
        })

    event.getLootTable("nova_structures:pots/pot_bunker")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.alternative(
                    LootEntry.reference("wayfarer:basic_pot").when(c => c.randomChance(0.9)),
                    LootEntry.reference("wayfarer:seed_pot")
                )
            )
        })

    event.getLootTable("nova_structures:pots/pot_undead_crypt")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("wayfarer:silverfish_eggs").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("nomansland:raw_grub").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:rotten_flesh").withWeight(5).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:bone_ash").withWeight(20).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("supplementaries:ash").withWeight(15).setCount([5, 10])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_nugget").withWeight(10).setCount([4, 8])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:silver_nugget").withWeight(5).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:bone_meal").withWeight(10).setCount([5, 10])
            )
            pool.addEntry(
                LootEntry.empty().withWeight(10)
            )
        })

//creeping crypt
    event.getLootTable("nova_structures:chests/creeping_crypt/crypt_grave")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("wayfarer:medium_grave")
            )
        })

    event.getLootTable("nova_structures:chests/creeping_crypt/crypt_hallway")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("wayfarer:medium_grave")
            )
        })

    event.getLootTable("nova_structures:chests/creeping_crypt/vault_creeping")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("tolerable_creepers:creeper_spores").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:arrow").withWeight(10).setCount([6, 12])
            )
            pool.addEntry(
                LootEntry.of("tolerable_creepers:mischief_arrow").withWeight(10).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("nomansland:firebomb").withWeight(5).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("tolerable_creepers:spore_bomb").withWeight(5).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:healing").withWeight(5).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:regeneration").withWeight(5).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("caverns_and_chasms:kunai").withWeight(5).setCount([4, 8])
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
                LootEntry.of("minecraft:golden_apple").withWeight(7)
            )
            pool.addEntry(
                LootEntry.of("minecraft:ominous_bottle").withWeight(10)
            )
            pool.rolls([1, 2])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("wayfarer:chthonic_calculus").withWeight(7)
            )
            pool.addEntry(
                LootEntry.of("minecraft:emerald").withWeight(15).setCount([4, 8])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_ingot").withWeight(7).setCount([2, 5])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_nugget").withWeight(3).setCount([6, 12])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:silver_nugget").withWeight(6).setCount([4, 8])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:silver_ingot").withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("minecraft:diamond").withWeight(3)
            )
            pool.rolls([1, 3])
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
                LootEntry.of("minecraft:bow").withWeight(5).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:crossbow").withWeight(5).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("shieldexp:golden_shield").withWeight(7).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("shieldexp:iron_shield").withWeight(3).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:chainmail_helmet[wayfarer:upgrade_count=1]").damage([0.1, 0.6]).withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("minecraft:chainmail_chestplate[wayfarer:upgrade_count=1]").damage([0.1, 0.6]).withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("minecraft:chainmail_leggings[wayfarer:upgrade_count=1]").damage([0.1, 0.6]).withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("minecraft:chainmail_boots[wayfarer:upgrade_count=1]").damage([0.1, 0.6]).withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("minecraft:chainmail_helmet[wayfarer:upgrade_count=2]").damage([0.1, 0.4]).withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:chainmail_chestplate[wayfarer:upgrade_count=2]").damage([0.1, 0.4]).withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:chainmail_leggings[wayfarer:upgrade_count=2]").damage([0.1, 0.4]).withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:chainmail_boots[wayfarer:upgrade_count=2]").damage([0.1, 0.4]).withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_helmet").damage([0.1, 0.6]).withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_chestplate").damage([0.1, 0.6]).withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_leggings").damage([0.1, 0.6]).withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_boots").damage([0.1, 0.6]).withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_helmet[wayfarer:upgrade_count=1]").damage([0.1, 0.4]).withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_chestplate[wayfarer:upgrade_count=1]").damage([0.1, 0.4]).withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_leggings[wayfarer:upgrade_count=1]").damage([0.1, 0.4]).withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_boots[wayfarer:upgrade_count=1]").damage([0.1, 0.4]).withWeight(1)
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
                LootEntry.of("nomansland:warding_effigy").withWeight(10).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.reference("wayfarer:medium_rings").withWeight(3)
            )
            pool.addEntry(
                LootEntry.of("newworld:illager_tome").withWeight(3)
            )
            pool.rolls([1, 2])
        })

    event.getLootTable("nova_structures:spawners/creeping_crypt/spawner_creeping")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("tolerable_creepers:creeper_spores").withWeight(10).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:arrow").withWeight(10).setCount([5, 10])
            )
            pool.addEntry(
                LootEntry.of("tolerable_creepers:mischief_arrow").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("nomansland:firebomb").withWeight(5).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("tolerable_creepers:spore_bomb").withWeight(5)
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:healing").withWeight(5)
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:regeneration").withWeight(5)
            )
            pool.addEntry(
                LootEntry.of("caverns_and_chasms:kunai").withWeight(5).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("nomansland:bandage").withWeight(10).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("nomansland:antidote_bandage").withWeight(5).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("nomansland:medicinal_bandage").withWeight(5).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:golden_apple").withWeight(5)
            )
            pool.addEntry(
                LootEntry.of("minecraft:splash_potion").addPotion("minecraft:poison").withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("minecraft:lingering_potion").addPotion("minecraft:poison").withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:splash_potion").addPotion("minecraft:slowness").withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("minecraft:lingering_potion").addPotion("minecraft:slowness").withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:splash_potion").addPotion("minecraft:weakness").withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("minecraft:lingering_potion").addPotion("minecraft:weakness").withWeight(1)
            )
            pool.rolls([1, 2])
        })

    event.getLootTable("nova_structures:spawners/creeping_crypt/spawner_creeping_ominous")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("tolerable_creepers:creeper_spores").withWeight(20).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("tolerable_creepers:mischief_arrow").withWeight(20).setCount([4, 8])
            )
            pool.addEntry(
                LootEntry.of("tolerable_creepers:spore_bomb").withWeight(10).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:healing").withWeight(7).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:regeneration").withWeight(7).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("caverns_and_chasms:kunai").withWeight(5).setCount([4, 8])
            )
            pool.addEntry(
                LootEntry.of("nomansland:bandage").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("nomansland:antidote_bandage").withWeight(7).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("nomansland:medicinal_bandage").withWeight(7).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:golden_apple").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("minecraft:splash_potion").addPotion("minecraft:poison").withWeight(3)
            )
            pool.addEntry(
                LootEntry.of("minecraft:lingering_potion").addPotion("minecraft:poison").withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("minecraft:splash_potion").addPotion("minecraft:slowness").withWeight(3)
            )
            pool.addEntry(
                LootEntry.of("minecraft:lingering_potion").addPotion("minecraft:slowness").withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("minecraft:splash_potion").addPotion("minecraft:weakness").withWeight(3)
            )
            pool.addEntry(
                LootEntry.of("minecraft:lingering_potion").addPotion("minecraft:weakness").withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:strength").withWeight(7)
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:swiftness").withWeight(7)
            )
            pool.rolls([2, 3])
        })

    event.getLootTable("nova_structures:pots/pot_creeping_crypt")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:gunpowder").withWeight(20).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("tolerable_creepers:creeper_spores").withWeight(10).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:silverfish_eggs").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("nomansland:raw_grub").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:rotten_flesh").withWeight(5).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:bone_ash").withWeight(20).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("supplementaries:ash").withWeight(15).setCount([5, 10])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_nugget").withWeight(10).setCount([4, 8])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:silver_nugget").withWeight(5).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:bone_meal").withWeight(10).setCount([5, 10])
            )
            pool.addEntry(
                LootEntry.empty().withWeight(10)
            )
        })

    event.getLootTable("nova_structures:archaelogy/crypt")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:stick").withWeight(5)
            )
            pool.addEntry(
                LootEntry.of("nomansland:pebbles").withWeight(20)
            )
            pool.addEntry(
                LootEntry.of("minecraft:bone").withWeight(25)
            )
            pool.addEntry(
                LootEntry.of("minecraft:skeleton_skull").withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("nomansland:raw_grub").withWeight(3)
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_nugget").withWeight(15)
            )
            pool.addEntry(
                LootEntry.of("minecraft:emerald").withWeight(25)
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_sword[wayfarer:upgrade_count=1]").withWeight(5).damage([0.1, 0.3])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_axe[wayfarer:upgrade_count=1]").withWeight(5).damage([0.1, 0.3])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_knife[wayfarer:upgrade_count=1]").withWeight(2).damage([0.1, 0.3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:bow").withWeight(3).damage([0.1, 0.3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:crossbow").withWeight(2).damage([0.1, 0.3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:shield").withWeight(3).damage([0.1, 0.3])
            )
            pool.addEntry(
                LootEntry.of("shieldexp:golden_shield").withWeight(2).damage([0.1, 0.3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:chainmail_helmet[wayfarer:upgrade_count=1]").damage([0.1, 0.3]).withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("minecraft:chainmail_chestplate[wayfarer:upgrade_count=1]").damage([0.1, 0.3]).withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("minecraft:chainmail_leggings[wayfarer:upgrade_count=1]").damage([0.1, 0.3]).withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("minecraft:chainmail_boots[wayfarer:upgrade_count=1]").damage([0.1, 0.3]).withWeight(2)
            )
            pool.addEntry(
                LootEntry.reference("wayfarer:high_rings").withWeight(2)
            )
        })

//undeground shelter
    event.getLootTable("nomansland:chests/underground_shelter")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.alternative(
                    LootEntry.reference("wayfarer:medium_food").when(c => c.randomChance(0.25)),//25%
                    LootEntry.reference("wayfarer:medium_mine").when(c => c.randomChance(0.33)),//25%
                    LootEntry.reference("wayfarer:medium_materials").when(c => c.randomChance(0.25)),//12%
                    LootEntry.reference("wayfarer:mine_materials").when(c => c.randomChance(0.33)),//12%
                    LootEntry.reference("wayfarer:medium_library").when(c => c.randomChance(0.5)),//12%
                    LootEntry.reference("wayfarer:medium_potions").when(c => c.randomChance(0.5)),//6%
                    LootEntry.reference("wayfarer:medium_reward"),//6%
                )
            )
        })

//small dungeon
    event.getLootTable("minecraft:chests/simple_dungeon")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.alternative(
                    LootEntry.reference("wayfarer:medium_food").when(c => c.randomChance(0.25)),//25%
                    LootEntry.reference("wayfarer:medium_materials").when(c => c.randomChance(0.33)),//25%
                    LootEntry.reference("wayfarer:medium_mine").when(c => c.randomChance(0.4)),//20%
                    LootEntry.reference("wayfarer:medium_library").when(c => c.randomChance(0.5)),//15%
                    LootEntry.reference("wayfarer:medium_potions").when(c => c.randomChance(0.5)),//7%
                    LootEntry.reference("wayfarer:medium_reward"),//7%
                )
            )
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("wayfarer:dungeon_discs")
            )
            pool.when(conditions => {
                conditions.randomChance(0.1)
            })
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("wayfarer:dungeon_designs")
            )
            pool.when(conditions => {
                conditions.randomChance(0.1)
            })
        })

    event.getLootTable("nomansland:chests/small_dungeon_core")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("wayfarer:medium_reward")
            )
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("wayfarer:dungeon_discs")
            )
            pool.when(conditions => {
                conditions.randomChance(0.1)
            })
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("wayfarer:dungeon_designs")
            )
            pool.when(conditions => {
                conditions.randomChance(0.1)
            })
        })

    event.getLootTable("nomansland:chests/dungeon_kitchen")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("wayfarer:medium_food")
            )
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("wayfarer:seed_pot")
            )
            pool.rolls(2)
        })

//mineshaft
    event.getLootTable("minecraft:chests/abandoned_mineshaft")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.alternative(
                    LootEntry.reference("wayfarer:mine_materials").when(c => c.randomChance(0.4)),//40%
                    LootEntry.reference("wayfarer:badlands_mine").when(c => c.matchStructure("minecraft:mineshaft_mesa")),//60%
                    LootEntry.reference("wayfarer:medium_mine")//60%
                )
            )
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.alternative(
                    LootEntry.reference("wayfarer:badlands_mine_reward").when(c => c.matchStructure("minecraft:mineshaft_mesa")),
                    LootEntry.reference("wayfarer:mine_reward")
                )
            )
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:music_disc_chirp").withWeight(12)
            )
            pool.addEntry(
                LootEntry.of("minecraft:music_disc_13").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("minecraft:music_disc_11").withWeight(2)
            )
            pool.when(conditions => {
                conditions.randomChance(0.1)
            })
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("vanity:design[vanity:design=\"vanity_deep_forged:refined_implements\", minecraft:item_name=\"'Refined Implements Design'\"]")
            )
            pool.when(conditions => {
                conditions.randomChance(0.1)
            })
        })

//trial chambers
    event.getLootTable("minecraft:chests/trial_chambers/reward")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:wind_charge").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:arrow").withWeight(20).setCount([6, 12])
            )
            pool.addEntry(
                LootEntry.of("nomansland:firebomb").withWeight(10).setCount([1, 2])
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
                LootEntry.of("minecraft:golden_apple").withWeight(7)
            )
            pool.addEntry(
                LootEntry.of("minecraft:ominous_bottle").withWeight(10)
            )
            pool.rolls([1, 2])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("wayfarer:chthonic_calculus").withWeight(7)
            )
            pool.addEntry(
                LootEntry.of("minecraft:emerald").withWeight(15).setCount([4, 8])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_ingot").withWeight(7).setCount([2, 5])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_nugget").withWeight(3).setCount([6, 12])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:silver_nugget").withWeight(6).setCount([4, 8])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:silver_ingot").withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("minecraft:diamond").withWeight(3)
            )
            pool.rolls([1, 3])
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
                LootEntry.of("minecraft:bow").withWeight(5).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:crossbow").withWeight(5).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("shieldexp:golden_shield").withWeight(7).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("shieldexp:iron_shield").withWeight(3).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:chainmail_helmet[wayfarer:upgrade_count=1]").damage([0.1, 0.6]).withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("minecraft:chainmail_chestplate[wayfarer:upgrade_count=1]").damage([0.1, 0.6]).withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("minecraft:chainmail_leggings[wayfarer:upgrade_count=1]").damage([0.1, 0.6]).withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("minecraft:chainmail_boots[wayfarer:upgrade_count=1]").damage([0.1, 0.6]).withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("minecraft:chainmail_helmet[wayfarer:upgrade_count=2]").damage([0.1, 0.4]).withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:chainmail_chestplate[wayfarer:upgrade_count=2]").damage([0.1, 0.4]).withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:chainmail_leggings[wayfarer:upgrade_count=2]").damage([0.1, 0.4]).withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:chainmail_boots[wayfarer:upgrade_count=2]").damage([0.1, 0.4]).withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_helmet").damage([0.1, 0.6]).withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_chestplate").damage([0.1, 0.6]).withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_leggings").damage([0.1, 0.6]).withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_boots").damage([0.1, 0.6]).withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_helmet[wayfarer:upgrade_count=1]").damage([0.1, 0.4]).withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_chestplate[wayfarer:upgrade_count=1]").damage([0.1, 0.4]).withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_leggings[wayfarer:upgrade_count=1]").damage([0.1, 0.4]).withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_boots[wayfarer:upgrade_count=1]").damage([0.1, 0.4]).withWeight(1)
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
                LootEntry.of("nomansland:warding_effigy").withWeight(10).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.reference("wayfarer:medium_rings").withWeight(3)
            )
            pool.rolls([1, 2])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("wayfarer:dungeon_discs")
            )
            pool.when(conditions => {
                conditions.randomChance(0.1)
            })
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("wayfarer:dungeon_designs")
            )
            pool.when(conditions => {
                conditions.randomChance(0.1)
            })
        })

    event.getLootTable("minecraft:chests/trial_chambers/reward_ominous")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("wayfarer:rift_sediment").withWeight(20).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:redstone").withWeight(20).setCount([4, 8])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:cinnabar").withWeight(15).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:chthonic_calculus").withWeight(15).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:mercury_droplet").withWeight(15).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("caverns_and_chasms:zirconia").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("wayfarer:lifesalt").withWeight(10)
            )
            pool.rolls([2, 3])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("wayfarer:stormtuning_fork").withWeight(10).damage([0.1, 0.6])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:stormtuning_fork[wayfarer:upgrade_count=1]").withWeight(5).damage([0.1, 0.4])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:heart_crystal").withWeight(10).damage([0.25, 0.5])
            )
            pool.addEntry(
                LootEntry.reference("wayfarer:high_rings").withWeight(15)
            )
            pool.addEntry(
                LootEntry.of("nomansland:warding_effigy").withWeight(10).setCount([3, 5])
            )
            pool.addEntry(
                LootEntry.of("minecraft:enchanted_golden_apple").withWeight(10)
            )
            pool.rolls([1, 2])
        })

    event.getLootTable("caverns_and_chasms:chests/trial_chambers/token")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:wind_charge").withWeight(12).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:arrow").withWeight(20).setCount([4, 8])
            )
            pool.addEntry(
                LootEntry.of("nomansland:firebomb").withWeight(10).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:healing").withWeight(5)
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:regeneration").withWeight(5)
            )
            pool.addEntry(
                LootEntry.of("caverns_and_chasms:kunai").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("nomansland:bandage").withWeight(10).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("nomansland:antidote_bandage").withWeight(5)
            )
            pool.addEntry(
                LootEntry.of("nomansland:medicinal_bandage").withWeight(5)
            )
            pool.addEntry(
                LootEntry.of("minecraft:golden_apple").withWeight(5)
            )
            pool.addEntry(
                LootEntry.of("minecraft:splash_potion").addPotion("minecraft:poison").withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("minecraft:lingering_potion").addPotion("minecraft:poison").withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:splash_potion").addPotion("minecraft:slowness").withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("minecraft:lingering_potion").addPotion("minecraft:slowness").withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:splash_potion").addPotion("minecraft:weakness").withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("minecraft:lingering_potion").addPotion("minecraft:weakness").withWeight(1)
            )
            pool.rolls([1, 2])
        })

    event.getLootTable("caverns_and_chasms:chests/trial_chambers/token_ominous")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:wind_charge").withWeight(10).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:arrow").withWeight(5).setCount([6, 12])
            )
            pool.addEntry(
                LootEntry.of("nomansland:firebomb").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:healing").withWeight(7)
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:regeneration").withWeight(7)
            )
            pool.addEntry(
                LootEntry.of("caverns_and_chasms:kunai").withWeight(10).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("nomansland:bandage").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("nomansland:antidote_bandage").withWeight(7).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("nomansland:medicinal_bandage").withWeight(7).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:golden_apple").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("minecraft:splash_potion").addPotion("minecraft:poison").withWeight(3)
            )
            pool.addEntry(
                LootEntry.of("minecraft:lingering_potion").addPotion("minecraft:poison").withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("minecraft:splash_potion").addPotion("minecraft:slowness").withWeight(3)
            )
            pool.addEntry(
                LootEntry.of("minecraft:lingering_potion").addPotion("minecraft:slowness").withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("minecraft:splash_potion").addPotion("minecraft:weakness").withWeight(3)
            )
            pool.addEntry(
                LootEntry.of("minecraft:lingering_potion").addPotion("minecraft:weakness").withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:strength").withWeight(7)
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:swiftness").withWeight(7)
            )
            pool.rolls([2, 3])
        })

    event.getLootTable("minecraft:chests/trial_chambers/corridor")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.alternative(
                    LootEntry.reference("wayfarer:medium_materials").when(c => c.randomChance(0.6)),//60%
                    LootEntry.reference("wayfarer:medium_food").when(c => c.randomChance(0.5)),//20%
                    LootEntry.reference("wayfarer:medium_potions")//20%
                )
            )
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("wayfarer:dungeon_discs")
            )
            pool.when(conditions => {
                conditions.randomChance(0.1)
            })
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("wayfarer:dungeon_designs")
            )
            pool.when(conditions => {
                conditions.randomChance(0.1)
            })
        })

    event.getLootTable("minecraft:chests/trial_chambers/entrance")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("minecraft:chests/trial_chambers/corridor")
            )
        })

    event.getLootTable("minecraft:chests/trial_chambers/intersection")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("minecraft:chests/trial_chambers/corridor")
            )
        })

    event.getLootTable("minecraft:chests/trial_chambers/intersection_barrel")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("minecraft:chests/trial_chambers/corridor")
            )
        })

    event.getLootTable("minecraft:chests/trial_chambers/supply")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("minecraft:chests/trial_chambers/corridor")
            )
        })

    event.getLootTable("minecraft:pots/trial_chambers/corridor")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.alternative(
                    LootEntry.reference("wayfarer:medium_pot").when(c => c.randomChance(0.9)),
                    LootEntry.reference("wayfarer:seed_pot")
                )
            )
        })

//ancient city
    event.getLootTable("minecraft:chests/ancient_city")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.alternative(
                    LootEntry.reference("wayfarer:high_reward").when(c => c.randomChance(0.5)),//50%
                    LootEntry.reference("wayfarer:high_materials").when(c => c.randomChance(0.4)),//20%
                    LootEntry.reference("wayfarer:high_potions").when(c => c.randomChance(0.33)),//10%
                    LootEntry.reference("wayfarer:high_grave").when(c => c.randomChance(0.6)),//12%
                    LootEntry.reference("wayfarer:high_mine")//8%
                )
            )
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:disc_fragment_5").withWeight(20).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:music_disc_13").withWeight(5)
            )
            pool.addEntry(
                LootEntry.of("minecraft:music_disc_11").withWeight(5)
            )
            pool.when(conditions => {
                conditions.randomChance(0.1)
            })
        })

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
                LootEntry.of("vanity:design[vanity:design=\"vanity_deep_forged:deep_forged\", minecraft:item_name=\"'Deep Forged Design'\"]").withWeight(10)
            )
            pool.when(conditions => {
                conditions.randomChance(0.1)
            })
        })

    event.getLootTable("minecraft:chests/ancient_city_center")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("minecraft:chests/ancient_city")
            )
        })

    event.getLootTable("abundant_atmosphere:chests/ancient_city_alchemy_room")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("minecraft:chests/ancient_city")
            )
        })

    event.getLootTable("nova_structures:chests/ancient_city")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("minecraft:chests/ancient_city")
            )
        })

    event.getLootTable("minecraft:chests/illager_mansion/ancient_city_raid_chest")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("minecraft:chests/ancient_city").matchStructure("minecraft:ancient_city")
            )
        })

    event.getLootTable("minecraft:chests/ancient_city_ice_box")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:ice").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("nomansland:icicles").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:packed_ice").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:snow_block").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:snowball").withWeight(5).setCount([2, 4])
            )
            pool.rolls([2, 3])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("wayfarer:high_food")
            )
            pool.rolls(2)
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("wayfarer:seed_pot")
            )
            pool.rolls(3)
        })

    event.getLootTable("minecraft:archaelogy/ancient_city")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("nomansland:pebbles").withWeight(20)
            )
            pool.addEntry(
                LootEntry.of("minecraft:bone").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("minecraft:skeleton_skull").withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("minecraft:raw_iron").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("wayfarer:raw_lead").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_nugget").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_ingot").withWeight(5)
            )
            pool.addEntry(
                LootEntry.of("wayfarer:silver_nugget").withWeight(7)
            )
            pool.addEntry(
                LootEntry.of("wayfarer:silver_ingot").withWeight(2)
            )
            pool.addEntry(
                LootEntry.of("minecraft:emerald").withWeight(15)
            )
            pool.addEntry(
                LootEntry.of("minecraft:diamond").withWeight(3)
            )
            pool.addEntry(
                LootEntry.of("wayfarer:mercury_droplet").withWeight(5)
            )
            pool.addEntry(
                LootEntry.of("minecraft:echo_shard").withWeight(5)
            )
            pool.addEntry(
                LootEntry.of("nomansland:warding_effigy").withWeight(5)
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_sword[wayfarer:upgrade_count=1]").withWeight(2).damage([0.1, 0.3])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_axe[wayfarer:upgrade_count=1]").withWeight(2).damage([0.1, 0.3])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_knife[wayfarer:upgrade_count=1]").withWeight(1).damage([0.1, 0.3])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_sword[wayfarer:upgrade_count=2]").withWeight(1).damage([0.1, 0.3])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_axe[wayfarer:upgrade_count=2]").withWeight(1).damage([0.1, 0.3])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:ruined_knife[wayfarer:upgrade_count=2]").withWeight(1).damage([0.1, 0.3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:bow").withWeight(2).damage([0.1, 0.3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:crossbow").withWeight(1).damage([0.1, 0.3])
            )
            pool.addEntry(
                LootEntry.of("shieldexp:golden_shield").withWeight(2).damage([0.1, 0.3])
            )
            pool.addEntry(
                LootEntry.of("shieldexp:iron_shield").withWeight(1).damage([0.1, 0.3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_helmet").damage([0.1, 0.3]).withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_chestplate").damage([0.1, 0.3]).withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_leggings").damage([0.1, 0.3]).withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_boots").damage([0.1, 0.3]).withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_helmet[wayfarer:upgrade_count=1]").damage([0.1, 0.3]).withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_chestplate[wayfarer:upgrade_count=1]").damage([0.1, 0.3]).withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_leggings[wayfarer:upgrade_count=1]").damage([0.1, 0.3]).withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("minecraft:iron_boots[wayfarer:upgrade_count=1]").damage([0.1, 0.3]).withWeight(1)
            )
            pool.addEntry(
                LootEntry.reference("wayfarer:high_rings").withWeight(1)
            )
            pool.addEntry(
                LootEntry.of("create:peculiar_bell").withWeight(3)
            )
            pool.addEntry(
                LootEntry.of("wayfarer:antique_grandbell").withWeight(4)
            )
            pool.addEntry(
                LootEntry.of("minecraft:mourner_pottery_sherd").withWeight(3)
            )
            pool.addEntry(
                LootEntry.of("minecraft:skull_pottery_sherd").withWeight(3)
            )
            pool.addEntry(
                LootEntry.of("minecraft:disc_fragment_5").withWeight(3)
            )
        })

//stronghold
    event.getLootTable("minecraft:chests/stronghold/generic")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.alternative(
                    LootEntry.reference("wayfarer:high_reward").when(c => c.randomChance(0.25)),//25%
                    LootEntry.reference("wayfarer:high_materials").when(c => c.randomChance(0.33)),//25%
                    LootEntry.reference("wayfarer:high_library").when(c => c.randomChance(0.5)),//25%
                    LootEntry.reference("wayfarer:high_food").when(c => c.randomChance(0.6)),//15%
                    LootEntry.reference("wayfarer:high_potions").when(c => c.randomChance(0.5)),//5%
                    LootEntry.reference("wayfarer:high_mine")//5%
                )
            )
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("wayfarer:stronghold_discs").when(c => c.randomChance(0.2))
            )
            pool.when(conditions => {
                conditions.randomChance(0.2)
            })
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("wayfarer:stronghold_designs").when(c => c.randomChance(0.2))
            )
            pool.when(conditions => {
                conditions.randomChance(0.2)
            })
        })

    event.getLootTable("minecraft:chests/stronghold_crossing")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("wayfarer:high_food")
            )
            pool.rolls(2)
        })

    event.getLootTable("minecraft:chests/stronghold_library")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.alternative(
                    LootEntry.reference("wayfarer:high_reward").when(c => c.randomChance(0.15)),
                    LootEntry.reference("wayfarer:high_library").when(c => c.randomChance(0.66)),
                    LootEntry.reference("wayfarer:high_potions")
                )
            )
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("wayfarer:stronghold_discs")
            )
            pool.when(conditions => {
                conditions.randomChance(0.1)
            })
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("wayfarer:stronghold_designs")
            )
            pool.when(conditions => {
                conditions.randomChance(0.1)
            })
        })

    event.getLootTable("minecraft:chests/stronghold/base")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("minecraft:chests/stronghold/generic")
            )
        })

    event.getLootTable("minecraft:chests/stronghold/jail")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("minecraft:chests/stronghold/generic")
            )
        })

    event.getLootTable("minecraft:chests/stronghold/jail_cell")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("minecraft:chests/stronghold/generic")
            )
        })

    event.getLootTable("minecraft:chests/stronghold/sewer")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("minecraft:chests/stronghold/generic")
            )
        })

    event.getLootTable("minecraft:chests/stronghold/library")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("minecraft:chests/stronghold_library")
            )
        })

    event.getLootTable("minecraft:chests/stronghold/library_bookshelf")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("minecraft:chests/stronghold_library")
            )
        })

    event.getLootTable("minecraft:chests/stronghold/library_eye")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("minecraft:chests/stronghold_library")
            )
        })

    event.getLootTable("minecraft:chests/stronghold/nether_portal")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("minecraft:chests/ruined_portal")
            )
        })

//misc
    event.getLootTable("nova_structures:chests/food_supply")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("wayfarer:inhabited_food")
            )
        })

    event.getLootTable("nova_structures:chests/water_supply")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("nomansland:bandage").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:string").withWeight(5).setCount([3, 6])
            )
            pool.rolls([1, 2])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:water_bucket").withWeight(20).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:potion").addPotion("minecraft:water").withWeight(10).setCount([1, 3])
            )
            pool.addEntry(
                LootEntry.of("minecraft:bucket").withWeight(10).setCount([1, 2])
            )
            pool.addEntry(
                LootEntry.of("minecraft:glass_bottle").withWeight(5).setCount([1, 3])
            )
            pool.rolls([2, 3])
        })

    event.getLootTable("nova_structures:chests/mining_supply")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.alternative(
                    LootEntry.reference("wayfarer:mine_materials").when(c => c.randomChance(0.2)),//20%
                    LootEntry.reference("wayfarer:badlands_mine").when(c => c.matchStructure(["minecraft:mineshaft_mesa", "nova_structures:badlands_miner_outpost"])),//80%
                    LootEntry.reference("wayfarer:medium_mine")//80%
                )
            )
        })
})