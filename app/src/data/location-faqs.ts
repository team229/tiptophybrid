export interface LocationFaq {
  q: string;
  a: string;
}

/** City-specific FAQ copy for the 15 rewritten location pages; also drives FAQPage JSON-LD. */
export const LOCATION_FAQS: Record<string, LocationFaq[]> = {
  'hybrid-vehicle-specialist-upland-ca': [
    { q: "Do you offer hybrid battery service for Upland residents?", a: "Yes. Our shop is on W 9th St in Upland, and we test hybrid battery modules, cooling fans and connections before recommending reconditioning, module replacement or a full pack. Call (909) 238-7028 to describe the warning lights and book a diagnostic." },
    { q: "How long does a hybrid battery replacement take if I drive in from Upland?", a: "Because you are only about 3 miles and 8 to 12 minutes from the shop, drop-off and pickup are straightforward. Replacement timing depends on the pack, parts availability and the condition of the cooling system, so we confirm the schedule by phone before you leave home." },
    { q: "Can I drive my hybrid to your shop from Upland with a warning light on?", a: "If the car drives normally, has no red overheating warning and the brake pedal feels secure, a short trip to our Upland shop is usually reasonable. If the red triangle is flashing, the cabin is hot or the car has lost power, call (909) 238-7028 first and ask about towing rather than risking a drive down Foothill Blvd." },
  ],
  'hybrid-vehicle-specialist-san-bernardino-ca': [
    { q: "Do you offer hybrid battery service for San Bernardino residents?", a: "Yes. We test hybrid packs from San Bernardino and the surrounding Inland Empire, including block voltages, cooling fan operation and fault codes, then explain whether reconditioning, module service or replacement makes sense. Call (909) 238-7028 to schedule a diagnostic." },
    { q: "How long does a hybrid battery replacement take if I drive in from San Bernardino?", a: "Plan for roughly 35 to 50 minutes of driving each way, depending on I-10 traffic. The replacement itself is scheduled after we confirm the diagnosis and have the right pack ready, and we will tell you the expected drop-off time before you make the trip." },
    { q: "Should I drive from San Bernardino to Upland if my hybrid has a red triangle warning?", a: "A steady warning light with normal power and temperature is different from a flashing light, overheating or a loss of power. If your car is overheating or unsafe, call us at (909) 238-7028 about towing instead of driving the 28 miles to our shop." },
  ],
  'hybrid-vehicle-specialist-los-angeles-ca': [
    { q: "Do you offer hybrid battery service for Los Angeles residents?", a: "Yes. Los Angeles drivers make the trip to our Upland shop for battery module testing, reconditioning and replacement because we focus on hybrid systems. Call (909) 238-7028 with your model and warning lights so we can prepare for your visit." },
    { q: "How long does a hybrid battery replacement take if I drive in from Los Angeles?", a: "The drive is about 34 miles, so plan for 45 to 70 minutes each way based on I-10 traffic. Once your car arrives, we confirm the diagnosis and parts availability before setting the repair time; we will call you with a realistic pickup window rather than promising an instant turnaround." },
    { q: "What should I do if my Prius shows a brake system warning in Los Angeles traffic?", a: "If the brake pedal feels normal but an ABS or BRAKE light is on, drive cautiously and have the actuator tested soon. If braking feels strange or the pedal sinks, stop driving and call (909) 238-7028 to arrange a safe tow to our Upland shop." },
  ],
  'hybrid-vehicle-specialist-fontana-ca': [
    { q: "Do you offer hybrid battery service for Fontana residents?", a: "Yes. Fontana is about 17 miles from our Upland shop, and we test hybrid battery modules, cooling fans and high-voltage connections on site. Call (909) 238-7028 if your car has a P0A80 code, reduced power or a red triangle warning." },
    { q: "How long does a hybrid battery replacement take if I drive in from Fontana?", a: "The drive along I-10 W usually takes 25 to 40 minutes, so many customers prefer to leave the car with us for a scheduled day. We confirm the diagnosis and the parts needed before you make the trip and give you a call when the repair is ready." },
    { q: "Can I drive from Fontana to Upland with a weak hybrid battery?", a: "A car with reduced electric assist but normal temperature and power can often be driven in carefully. If the battery overheats, the warning light flashes or you notice a burning smell, call (909) 238-7028 and ask about towing instead of taking the freeway to Upland." },
  ],
  'hybrid-vehicle-specialist-corona-ca': [
    { q: "Do you offer hybrid battery service for Corona residents?", a: "Yes. We test hybrid battery packs from Corona for weak modules, charging imbalance and cooling problems, then discuss repair and replacement options clearly. Call (909) 238-7028 to schedule a diagnostic at our Upland shop." },
    { q: "How long does a hybrid battery replacement take if I drive in from Corona?", a: "The drive via CA-91 and CA-71 is about 20 miles, typically 35 to 50 minutes. We usually schedule battery replacement after a diagnostic so the correct pack is ready when you arrive, and we confirm the expected time on the phone." },
    { q: "Can I take CA-91 to Upland if my hybrid shows a high-voltage warning?", a: "If the warning is steady, the temperature gauge is normal and the car drives normally, a cautious trip may be fine. When the car limits power, overheats or smells hot, call (909) 238-7028 first and ask about towing rather than taking CA-91." },
  ],
  'hybrid-vehicle-specialist-redlands-ca': [
    { q: "Do you offer hybrid battery service for Redlands residents?", a: "Yes. Our Upland shop tests hybrid battery blocks, fans and high-voltage connections for Redlands customers, then explains whether module repair, reconditioning or replacement fits your car. Call (909) 238-7028 with your vehicle details to schedule a visit." },
    { q: "How long does a hybrid battery replacement take if I drive in from Redlands?", a: "The drive via I-10 W is roughly 31 miles and usually 40 to 55 minutes. Battery work is scheduled after we diagnose the pack and confirm parts, so you are not making the trip twice; we confirm the drop-off and pickup plan by phone." },
    { q: "Should I drive from Redlands to Upland if my hybrid feels weak on the mountain grades?", a: "If your car is only low on electric assist and stays at normal temperature, a gentle drive may be possible. If it overheats, flashes a red triangle or refuses to maintain speed, pull over and call (909) 238-7028 about a tow instead of trying to climb toward the freeway." },
  ],
  'hybrid-vehicle-specialist-yorba-linda-ca': [
    { q: "Do you offer hybrid battery service for Yorba Linda residents?", a: "Yes. Drivers from Yorba Linda bring their hybrid batteries to our Upland shop for module testing, cooling inspections and replacement planning. Call (909) 238-7028 to tell us your model and symptoms so we can book the right diagnostic." },
    { q: "How long does a hybrid battery replacement take if I drive in from Yorba Linda?", a: "Plan on about 24 miles and 35 to 50 minutes via CA-57 and I-10. We confirm the battery diagnosis and parts availability before scheduling the replacement, then give you a realistic time so the trip from Yorba Linda is worth it." },
    { q: "Which route is easiest from Yorba Linda if my hybrid has a warning light?", a: "If your car is safe to drive, take surface streets to CA-57 N, connect to I-10 W and exit at Central Ave. If the warning light is flashing, the car is overheating or you smell hot coolant, call (909) 238-7028 before driving and we will discuss towing." },
  ],
  'hybrid-vehicle-specialist-el-monte-ca': [
    { q: "Do you offer hybrid battery service for El Monte residents?", a: "Yes. We test hybrid batteries from El Monte for weak modules, cooling restrictions and charging problems, and we can explain whether reconditioning or replacement is the better route. Call (909) 238-7028 to schedule a diagnostic at our Upland shop." },
    { q: "How long does a hybrid battery replacement take if I drive in from El Monte?", a: "The drive along I-10 E is about 22 miles, usually 30 to 45 minutes. We schedule battery replacement after diagnosis and parts confirmation, so once you arrive the plan is clear and we can give you an accurate pickup estimate." },
    { q: "Can I take I-10 E to Upland if my hybrid's battery warning light is on?", a: "If the car drives normally, keeps a normal temperature and has no unusual noises, a careful drive is usually acceptable. For overheating, a flashing warning or a sudden loss of power, call (909) 238-7028 and ask about towing instead of risking the freeway trip." },
  ],
  'hybrid-vehicle-specialist-whittier-ca': [
    { q: "Do you offer hybrid battery service for Whittier residents?", a: "Yes. Whittier drivers come to our Upland shop for hybrid battery module testing, fan and vent cleaning, reconditioning and replacement advice. Call (909) 238-7028 with your model and symptoms to arrange a diagnostic." },
    { q: "How long does a hybrid battery replacement take if I drive in from Whittier?", a: "The route via I-605 and I-10 E is roughly 28 miles and typically 40 to 55 minutes. We prefer to diagnose the battery first, then schedule the replacement when the correct pack is available, and we confirm the timing with you before the trip." },
    { q: "Can I drive from Whittier to Upland with an ABS warning light on my Prius?", a: "If the brake pedal feels normal and the car stops smoothly, drive cautiously and have the actuator checked soon. If the pedal is soft, the car pulls under braking or a red BRAKE warning appears, call (909) 238-7028 to discuss a tow instead." },
  ],
  'hybrid-vehicle-specialist-west-covina-ca': [
    { q: "Do you offer hybrid battery service for West Covina residents?", a: "Yes. West Covina is only about 16 miles from our Upland shop, and we test hybrid battery modules, cooling fans and charging balance on site. Call (909) 238-7028 to book a diagnostic and tell us what warning lights you are seeing." },
    { q: "How long does a hybrid battery replacement take if I drive in from West Covina?", a: "The I-10 E drive usually takes 25 to 40 minutes. We diagnose the battery first and then schedule replacement once the right pack is ready, so you are not making unnecessary trips; we confirm the expected timeline before you arrive." },
    { q: "What should I check before driving from West Covina to Upland with a hybrid warning?", a: "Make sure the temperature gauge is normal, the car has full power and there are no unusual smells or noises. If the red triangle is flashing or the car is overheating, call (909) 238-7028 and ask about towing instead of driving to Upland." },
  ],
  'hybrid-vehicle-specialist-rialto-ca': [
    { q: "Do you offer hybrid battery service for Rialto residents?", a: "Yes. Rialto drivers bring their hybrids to our Upland shop for battery testing, cooling service and replacement advice. Call (909) 238-7028 to describe your car and warning lights so we can schedule the right diagnostic." },
    { q: "How long does a hybrid battery replacement take if I drive in from Rialto?", a: "Plan for about 21 miles and 30 to 45 minutes via I-10 W. We diagnose the battery first, confirm parts availability, and then schedule the replacement so you know when to drop off the car and when to plan your return trip." },
    { q: "Is it safe to drive from Rialto to Upland with a hybrid battery warning light?", a: "A steady warning with normal temperature and power is usually safe for a cautious drive. If the warning is flashing, the car is overheating, or you smell burning or see smoke, call (909) 238-7028 and ask about towing rather than driving to Upland." },
  ],
  'hybrid-vehicle-specialist-anaheim-ca': [
    { q: "Do you offer hybrid battery service for Anaheim residents?", a: "Yes. Anaheim drivers come to our Upland shop for hybrid battery testing, cooling fan service, module repair and replacement advice. Call (909) 238-7028 with your vehicle details and warning lights to arrange a diagnostic." },
    { q: "How long does a hybrid battery replacement take if I drive in from Anaheim?", a: "The drive via CA-57 and I-10 W is about 27 miles and usually 40 to 60 minutes. We confirm the diagnosis and have the correct pack ready before scheduling the replacement, so you know how long the car will be with us before making the trip." },
    { q: "Can I drive from Anaheim to Upland if my hybrid shows a cooling warning?", a: "If the car is not overheating, the warning is steady and power feels normal, a cautious drive may be fine. If the temperature gauge rises, the red triangle flashes or the car reduces power, pull over and call (909) 238-7028 to discuss towing to Upland." },
  ],
  'hybrid-vehicle-specialist-glendale-ca': [
    { q: "Do you offer hybrid battery service for Glendale residents?", a: "Yes. Glendale drivers make the trip to our Upland shop for hybrid battery testing, module repair, cooling service and replacement planning. Call (909) 238-7028 to tell us your model and symptoms and schedule a diagnostic." },
    { q: "How long does a hybrid battery replacement take if I drive in from Glendale?", a: "Plan on about 34 miles and 45 to 65 minutes via CA-134 E and I-210 E, plus the local drive on Foothill Blvd. We confirm the diagnosis and parts first, then give you a realistic time window before you leave Glendale." },
    { q: "Is the 210 route from Glendale to Upland safe with a hybrid warning light?", a: "A steady warning light with normal temperature and full power is one thing; a flashing red triangle, overheating or sudden power loss is another. In the second case, pull over and call (909) 238-7028 to arrange a tow instead of taking the freeway." },
  ],
  'hybrid-vehicle-specialist-rancho-cucamonga-ca': [
    { q: "Do you offer hybrid battery service for Rancho Cucamonga residents?", a: "Yes. We are just a few miles away in Upland, and we test hybrid battery packs for module imbalance, cooling problems and charging faults before explaining your repair options. Call (909) 238-7028 to schedule a diagnostic." },
    { q: "How long does a hybrid battery replacement take if I drive in from Rancho Cucamonga?", a: "The short drive on Foothill Blvd takes about 15 to 25 minutes, so drop-off and pickup are convenient. Replacement timing depends on the pack and parts availability, and we confirm the schedule with you before you leave home." },
    { q: "Can I drive from Rancho Cucamonga to Upland with a hybrid battery warning?", a: "With a steady warning, normal temperature and normal power, a short local drive to our shop is usually reasonable. If the car overheats, flashes a red warning or reduces power, call (909) 238-7028 and ask about towing instead of driving on Foothill Blvd." },
  ],
  'hybrid-vehicle-specialist-riverside-ca': [
    { q: "Do you offer hybrid battery service for Riverside residents?", a: "Yes. Riverside drivers come to our Upland shop for hybrid battery testing, module repair, cooling service and replacement advice. Call (909) 238-7028 with your model and symptoms so we can schedule the right diagnostic." },
    { q: "How long does a hybrid battery replacement take if I drive in from Riverside?", a: "The drive via CA-91, CA-60 and I-10 W is about 25 miles and usually 35 to 50 minutes. We diagnose first, confirm parts and then schedule the replacement, so you know how much time to plan for before making the trip." },
    { q: "Can I drive from Riverside to Upland if my hybrid is showing a red triangle warning?", a: "If the warning is steady, the temperature is normal and the car has full power, a careful drive may be possible. If the red triangle flashes, the car overheats or it enters limp mode, pull over and call (909) 238-7028 to discuss towing instead of driving to Upland." },
  ],
  'hybrid-vehicle-specialist-alhambra-ca': [
    { q: "My Alhambra hybrid is used for rideshare. What maintenance matters most?", a: "Brakes, cooling and battery health. Rideshare duty means constant stops and long hot idles, which wear the actuator and cook the pack. Cleaning the fan and inspecting the brake system on a schedule is cheaper than waiting for a failure." },
    { q: "Can I wait at the shop during service?", a: "For diagnostics and short jobs, yes. Longer repairs are better as a drop-off. We will tell you the expected time when you book, and there is seating at the shop." },
    { q: "Do you test the 12-volt battery?", a: "Yes, as part of the inspection. A weak auxiliary battery causes a surprising share of confusing hybrid symptoms, and it is a cheap fix compared with the alternatives." },
  ],
  'hybrid-vehicle-specialist-apple-valley-ca': [
    { q: "My Apple Valley hybrid battery seems weak in winter. Is it failing?", a: "Cold weather reduces battery performance, so a weak pack shows up first in winter. It may recover as temperatures rise, but that usually means the pack is marginal. We load-test it to see whether it is weather or wear." },
    { q: "How should I prepare for the drive to Upland?", a: "Check coolant, tire pressure and warning lights, and call (909) 238-7028 with your symptoms so we can plan the visit. A car with a red triangle, overheating or brake problems should be towed, not driven down the hill." },
    { q: "Do you keep hybrid parts in stock?", a: "We stock some common items and can usually source others quickly, but availability varies by model. Calling ahead with your vehicle details allows us to confirm before you make the long trip." },
  ],
  'hybrid-vehicle-specialist-arcade-ca': [
    { q: "Where exactly is Arcade, and how do I get to your shop?", a: "Arcade is an unincorporated community in San Bernardino County. Since there is no single town center, we route it from San Bernardino: about 28 to 30 miles west to Upland via I-215 and I-10. Call (909) 238-7028 with your cross streets for a better estimate." },
    { q: "Do you serve unincorporated communities?", a: "Yes. We serve drivers from throughout the Inland Empire and San Gabriel Valley, including unincorporated areas without their own shops. The address is what matters for the drive, not a city boundary." },
    { q: "How early should I book?", a: "A few days ahead is sensible, and longer if parts may be needed. Because the drive from the San Bernardino side is significant, we confirm parts availability before you come in." },
  ],
  'hybrid-vehicle-specialist-azusa-ca': [
    { q: "My Azusa hybrid loses power on the 210 on-ramp. What should I check?", a: "An on-ramp climb loads the battery, inverter and transaxle all at once. We check for weak modules, a failing inverter pump and transmission faults before recommending parts. A scan and road test with live data usually narrows it quickly." },
    { q: "Do you clean hybrid battery filters?", a: "Yes. We inspect and clean the fan, filter and ducting during battery service. In foothill communities with dust and leaves, that maintenance matters more than the schedule suggests." },
    { q: "Can I drop my car off before work?", a: "Arrangements depend on the day, so call (909) 238-7028 ahead of time. We can often take a car early if the work is planned, and Azusa is close enough for a convenient drop-off." },
  ],
  'hybrid-vehicle-specialist-baldwin-park-ca': [
    { q: "Is the drive from Baldwin Park to Upland worth it for hybrid repair?", a: "If you need battery, inverter or brake actuator work, yes, because we do it in one place with hybrid-specific tools. Call (909) 238-7028 with your symptoms and we will tell you if a closer shop would be better for something simple." },
    { q: "My Baldwin Park hybrid has a burning smell after a climb. What is happening?", a: "A hot battery, brakes or inverter can all smell. Stop driving, let it cool and have it inspected. Climbing with a weak battery or dragging brakes can cause real damage, so do not ignore the smell." },
    { q: "Do you replace hybrid batteries with new or reconditioned packs?", a: "Both options come up depending on the car, the budget and the condition of the rest of the pack. We explain the trade-offs and the expected life of each choice before you decide." },
  ],
  'hybrid-vehicle-specialist-brea-ca': [
    { q: "Is the drive from Brea to Upland worth it?", a: "For hybrid-specific repairs, yes for many owners, because we handle battery, inverter and brake work in one shop. For routine maintenance, a local option may be fine. Call (909) 238-7028 and describe the problem; we will tell you honestly." },
    { q: "How often should I clean the battery cooling fan?", a: "It depends on dust and pet hair. We inspect it at every battery service and clean it when airflow is reduced. In warm inland conditions, an annual check is a sensible habit." },
    { q: "Do you offer a written estimate before repairs?", a: "Yes. We diagnose the car, explain the findings and provide an estimate for approval. No work starts without your go-ahead, and we explain the priority of each item." },
  ],
  'hybrid-vehicle-specialist-chino-ca': [
    { q: "How often should a Chino hybrid battery cooling fan be cleaned?", a: "There is no single interval, because dust and pet hair build up faster in some cars than others. We check the fan and filter at every battery service and recommend cleaning when airflow drops. In dusty Chino conditions, an annual inspection is a reasonable habit." },
    { q: "Can you repair a hybrid battery instead of replacing the whole pack?", a: "Often, yes. If testing shows one or two weak modules and the rest are balanced, we can replace or recondition those modules. If the pack is corroded or broadly out of balance, replacement is the honest recommendation, and we show you the numbers either way." },
    { q: "My Chino hybrid makes a humming noise when I press the brake. Is that urgent?", a: "A brief hum at startup can be normal actuator priming. Constant running, a stiff pedal or BRAKE and VSC lights together deserve a prompt check, because the actuator is part of your braking system. Call (909) 238-7028 and describe the noise and pedal feel." },
  ],
  'hybrid-vehicle-specialist-chinohills-ca': [
    { q: "My Chino Hills hybrid battery warning appears on hills. Is that serious?", a: "It can be. Hills expose a weak pack or a cooling problem that flat roads hide. Avoid hard climbs with a warning active, and have the battery and fan checked. Ignoring it can turn a repairable module issue into a full pack replacement." },
    { q: "Do you offer diagnostics for all hybrid brands?", a: "We handle the common hybrid families, including Toyota, Lexus, Honda and Ford, and we say so upfront if a brand needs a tool or part we cannot support. Call (909) 238-7028 with your model before making the trip." },
    { q: "Can I wait for a diagnostic at your Upland shop?", a: "Yes, diagnostics are usually a shorter visit and there is seating at the shop. Larger repairs are better planned as a drop-off. We will tell you the expected time when you book." },
  ],
  'hybrid-vehicle-specialist-claremont-ca': [
    { q: "How do you decide whether a Claremont hybrid battery needs repair or replacement?", a: "We measure block voltages, internal resistance, cooling performance and fault history first. If one or two modules are weak and the rest are healthy, reconditioning or module replacement can make sense. A pack with widespread imbalance or corrosion usually points toward replacement, and we explain the evidence before you decide." },
    { q: "Can I wait at the shop while my hybrid is serviced?", a: "For diagnostics and shorter repairs, yes. Battery replacement, transaxle work and engine jobs take longer, so we usually schedule those for a day when you can leave the car. Claremont is close enough that drop-off and pickup are easy either way." },
    { q: "Is it safe to drive a hybrid with a red triangle from Claremont to Upland?", a: "Only if power, temperature and braking all feel normal. A flashing triangle, overheating, a burning smell or a soft brake pedal means stop and call (909) 238-7028 for a tow rather than risk the trip." },
  ],
  'hybrid-vehicle-specialist-colton-ca': [
    { q: "My Colton hybrid battery gets hot in summer. What can I do?", a: "Keep the battery cooling fan and filter clean, park in shade when you can, and avoid long idles with heavy air conditioning. If a temperature warning appears, stop and let it cool. Heat damage is cumulative, so address it early." },
    { q: "Do you work on high-mileage hybrids?", a: "Yes. Many Colton cars are well past 150,000 miles, and targeted battery, brake or inverter repairs can keep them going. We compare repair cost with the car's condition and give you the honest choice." },
    { q: "How long will a battery replacement take?", a: "Usually a few hours once the correct pack is ready, but it varies by model and parts availability. Call (909) 238-7028 with your vehicle details and we will give you a realistic window before you drive in." },
  ],
  'hybrid-vehicle-specialist-covina-ca': [
    { q: "How can I tell if my Covina hybrid needs a brake actuator?", a: "Symptoms include a pump that runs constantly, a hard or sinking pedal, and BRAKE or VSC lights. Because this affects braking, have it checked promptly. We test the actuator and quote repair or replacement options." },
    { q: "Do you use OEM or aftermarket hybrid batteries?", a: "It depends on the car and what is available. We explain the options, expected life and cost differences before you choose. There is no single right answer for every budget or vehicle." },
    { q: "Is it normal for the battery fan to run a lot in summer?", a: "Some fan activity is normal in heat, but constant loud running suggests the pack is hot or airflow is restricted. Cleaning the filter often quiets it. If it continues, have the cooling system and battery checked." },
  ],
  'hybrid-vehicle-specialist-diamond-bar-ca': [
    { q: "My Diamond Bar hybrid loses power going up hills. Is the battery failing?", a: "It could be the battery, but an inverter pump or transaxle fault can feel similar. We load-test the pack and check cooling and drivetrain data before recommending a repair. Hills expose problems that flat roads hide, so your description is useful." },
    { q: "Can I drive from Diamond Bar with a hybrid warning light?", a: "A steady light with normal power and temperature may allow a careful trip. A flashing light, red triangle, overheating or brake trouble means stop and call (909) 238-7028 to discuss towing." },
    { q: "Do you service Lexus hybrids as well as Toyota?", a: "Yes. Lexus ES, RX, CT and NX hybrids use closely related systems, and we diagnose them with the same tools and care we apply to Toyota models." },
  ],
  'hybrid-vehicle-specialist-eagle-rock-ca': [
    { q: "Is the drive from Eagle Rock to Upland worth it for hybrid service?", a: "For hybrid-specific work, many owners think so, because we test and repair battery, inverter and brake systems in one place instead of sending parts out. For a routine oil change it may not be. Call (909) 238-7028 and we will tell you honestly whether the trip makes sense." },
    { q: "Can a failing brake actuator in my Eagle Rock hybrid be repaired rather than replaced?", a: "It depends on the failure. Some actuator problems are electrical or hydraulic and can be repaired, while a worn accumulator or motor may call for replacement. We test the unit, explain the options and quote both paths before doing the work." },
    { q: "What should I do if my hybrid battery overheats in Los Angeles traffic?", a: "Pull off safely, turn the car off and let it cool. A clogged fan or filter, low coolant or a failing module can cause it. Do not keep driving with a hot battery warning; call (909) 238-7028 and we will help you decide between a cautious drive and a tow." },
  ],
  'hybrid-vehicle-specialist-eastvale-ca': [
    { q: "My Eastvale hybrid is fine in town but loses power on the freeway. What could that be?", a: "A weak battery pack, a failing inverter pump or a transmission issue can all behave that way under sustained load. We scan it, watch live data at speed and test the cooling system before recommending a repair." },
    { q: "How much downtime should I expect for a transaxle repair?", a: "It depends on whether we are servicing fluid and seals or replacing internal parts. Simple service can be same-day, while deeper repairs take longer. Call (909) 238-7028 with your model and symptoms for a realistic estimate." },
    { q: "Do you work on Hyundai and Kia hybrids?", a: "Yes, along with Toyota, Lexus, Honda and Ford hybrids. Some models have less aftermarket parts support, so we confirm parts availability before scheduling. The diagnostic approach is the same regardless of badge." },
  ],
  'hybrid-vehicle-specialist-garden-grove-ca': [
    { q: "Is the drive from Garden Grove worth it for hybrid service?", a: "For specialized work, many owners make the trip because we handle battery, inverter and brake systems together. For routine service, a local shop may be fine. Call (909) 238-7028 with your symptoms and we will give you a straight answer." },
    { q: "How long will you need my car?", a: "That depends on the repair. Diagnostics are short, while battery or transmission work can take a day or more. We confirm timing after the diagnosis and tell you before you commit to the drive." },
    { q: "Can you check my hybrid before a long road trip?", a: "Yes. A pre-trip inspection covers battery cooling, inverter coolant, brakes, tires and fluids. It is a sensible stop before a desert drive, and we can usually do it in one visit." },
  ],
  'hybrid-vehicle-specialist-glendora-ca': [
    { q: "Is a hybrid good for Glendora's hills?", a: "Yes, when the battery and cooling system are healthy. The electric motor helps on climbs and captures energy on descents. A marginal pack or blocked fan can make hills feel much harder, so have those checked if you notice a change." },
    { q: "How often should I service the hybrid cooling system?", a: "Inspect the battery fan and filter at least once a year in dusty foothill conditions, and check inverter coolant at every service. We do both during a routine hybrid inspection." },
    { q: "Do you work on Lexus hybrids in Glendora?", a: "Yes. Lexus ES, RX, NX and CT hybrids use systems closely related to Toyota's, and we service them with the same care and tools." },
  ],
  'hybrid-vehicle-specialist-hesperia-ca': [
    { q: "Is a hybrid a good choice in Hesperia's climate?", a: "Yes, but heat and dust mean cooling maintenance matters more than in milder areas. Keep the battery fan and filter clean, watch for temperature warnings and service the inverter cooling system. With that care, hybrids do fine in the high desert." },
    { q: "How far ahead should I book the drive from Hesperia?", a: "At least a few days, and longer if parts may be needed. Call (909) 238-7028 with your model, year and symptoms so we can check parts availability before you commit to the trip." },
    { q: "What if my car breaks down on the way?", a: "Call us first. We can help you find a safe tow option and make sure the car comes to the shop. Do not keep driving if the car limits power, overheats or has brake problems." },
  ],
  'hybrid-vehicle-specialist-jurupa-valley-ca': [
    { q: "Do you work on hybrids used for small business or hauling?", a: "Yes, with the caveat that towing and heavy loads accelerate wear. We inspect the cooling system, transaxle and brakes with that use in mind. Tell us what you carry or tow when you call (909) 238-7028." },
    { q: "How far is the shop from different parts of Jurupa Valley?", a: "The area is large, so the drive ranges from roughly 15 to 25 miles depending on your location. Nineteen miles is a fair average. Call with your cross streets and we will give a better estimate." },
    { q: "Can you fix an inverter coolant leak in one day?", a: "Often yes, if parts are available, but it depends on the source and the model. We pressure-test first and confirm timing before you make the drive." },
  ],
  'hybrid-vehicle-specialist-la-crescenta-ca': [
    { q: "Is my La Crescenta hybrid safe for canyon driving?", a: "A healthy hybrid handles grades well, but a weak battery or cooling system can overheat on long climbs. Have the pack, fan and inverter pump checked before a serious canyon trip. If a warning appears on the road, pull off and let it cool." },
    { q: "How long does hybrid battery service take?", a: "Testing may take an hour or two, while replacement can take several hours depending on the model and parts. Call (909) 238-7028 with your vehicle details and we will give you a realistic window before you drive from La Crescenta." },
    { q: "Do you check the brake system after mountain driving?", a: "Yes. Mountain roads work brakes hard, and hybrids blend friction and regenerative braking. We inspect pad wear, fluid and actuator operation so a downhill habit does not turn into a safety surprise." },
  ],
  'hybrid-vehicle-specialist-la-habra-ca': [
    { q: "Is it worth driving from La Habra for hybrid battery service?", a: "For battery, inverter or actuator work, many owners say yes, because we handle the whole hybrid system. For a quick oil change, a local shop is fine. Call (909) 238-7028 and we will tell you honestly what makes sense." },
    { q: "How long can I expect my hybrid battery to last?", a: "That varies with climate, mileage, cooling maintenance and the model. Many packs last well over a decade, while hot inland use shortens that. We measure your pack's health rather than quoting a single number." },
    { q: "Do you check the inverter coolant?", a: "Yes, on every hybrid inspection. Inverter cooling faults can cause expensive damage quickly, and a small leak is easy to miss without a pressure test." },
  ],
  'hybrid-vehicle-specialist-la-puente-ca': [
    { q: "My La Puente hybrid is full of passengers and gets hot. What can I do?", a: "Clean battery cooling components, avoid maximum AC with a hot pack and address any temperature warning immediately. A pack that repeatedly runs hot will fail early. We can inspect the fan and filter and check for a failing module." },
    { q: "Do you service hybrids that are not Toyotas?", a: "Yes, we work on Honda, Ford and some other hybrid systems, but capability varies by model. Call (909) 238-7028 with the make, model and year and we will confirm before you come in." },
    { q: "How much does a diagnostic cost?", a: "Diagnostic fees depend on the job and can be discussed when you call. We tell you the fee upfront and explain what it covers, so there are no surprises when you arrive." },
  ],
  'hybrid-vehicle-specialist-la-verne-ca': [
    { q: "Is a hybrid battery repair in La Verne worth it on a 12-year-old car?", a: "It depends on the rest of the car's condition. If the body, brakes and drivetrain are sound, a battery repair can add years of service for far less than a replacement vehicle. We inspect the whole hybrid system and give you an honest comparison." },
    { q: "How long does the drive from La Verne take?", a: "Typically 10 to 18 minutes for about 6 miles, depending on traffic near the college and downtown. If you are dropping off before work, call (909) 238-7028 and we will confirm the best time." },
    { q: "Do you clean hybrid battery cooling fans?", a: "Yes. We inspect and clean the fan, filter and ducting whenever we service a battery, because poor airflow is a leading cause of early pack failure in warm inland areas like ours." },
  ],
  'hybrid-vehicle-specialist-loma-linda-ca': [
    { q: "My Loma Linda commute is mostly freeway. What hybrid problems should I watch for?", a: "Sustained freeway speeds are easier on the battery than stop-and-go, but the inverter and transaxle still work hard in summer heat. Watch for reduced power, a whining coolant pump, or brake pedal changes. A scan can catch a failing pump before the inverter overheats." },
    { q: "Do you offer same-day service for Loma Linda drivers?", a: "Some diagnostics and minor repairs can be done the same day if you arrive early, and we keep appointment slots for commuters. Battery or transmission work usually needs the car longer, so call (909) 238-7028 with your model and symptoms and we will give you a realistic window." },
    { q: "What causes a hybrid battery to fail early in hot inland areas?", a: "Heat, poor cooling airflow and long periods at a high state of charge are the usual suspects. Cleaning the battery fan and filter, parking in shade when possible and fixing cooling faults early can extend pack life. We inspect those items on every Loma Linda battery visit." },
  ],
  'hybrid-vehicle-specialist-los-feliz-ca': [
    { q: "Is the long drive from Los Feliz worth it for hybrid repair?", a: "For specialized work, often yes, because we handle battery, inverter and brake systems together. For something simple, a local shop may be more practical. Call (909) 238-7028 and describe the issue; we will give you an honest answer." },
    { q: "My hybrid sits for weeks in Los Feliz. What should I do?", a: "Drive it occasionally or use a maintainer on the 12-volt battery, and have the traction pack checked if it has been sitting for months. A flat auxiliary battery and an out-of-balance hybrid pack create confusing symptoms." },
    { q: "Can I get an estimate before making the trip?", a: "Yes. Call with your model, year and symptoms, and we can outline likely diagnostics and costs. Exact numbers need the car, but you will know what the visit could involve." },
  ],
  'hybrid-vehicle-specialist-monrovia-ca': [
    { q: "Is a hybrid good for Monrovia hills?", a: "Yes, hybrids handle grades well when healthy, because the electric motor assists on climbs and recaptures energy on descents. The risk is a marginal battery or cooling system. A load test before a big mountain trip is wise." },
    { q: "Why does my hybrid smell hot after driving up the hill?", a: "It could be the battery, brakes or inverter. Stop and let it cool, then have it inspected. Climbing with a weak cooling system can damage expensive components, so do not ignore the smell." },
    { q: "Can you check a used hybrid before I buy it in Monrovia?", a: "Yes, we offer pre-purchase inspections that include battery health, cooling, brakes and fault history. It is one of the best ways to avoid inheriting someone else's expensive problem." },
  ],
  'hybrid-vehicle-specialist-montclair-ca': [
    { q: "My Montclair hybrid only does short trips. Does it need different maintenance?", a: "Short trips are harder on the battery and oil than long ones. It helps to take the car on a longer drive now and then, keep the cooling fan clean and service the oil on schedule. We check the pack and 12-volt battery together at each visit." },
    { q: "Can I walk from the shop to Montclair Place?", a: "The shop is on the Upland side of 9th Street, and the Montclair commercial area is close. If you plan to wait, call (909) 238-7028 first so we can tell you whether the job is a short one or a full day." },
    { q: "Why does my hybrid show a battery warning in cold weather?", a: "Cold reduces battery performance and can trigger warnings on a pack that is already marginal. It may clear as the car warms, but the underlying weakness is still there. A load test tells us whether it is weather or a failing pack." },
  ],
  'hybrid-vehicle-specialist-monterey-park-ca': [
    { q: "My Monterey Park hybrid battery gets hot in traffic. What should I do?", a: "Avoid long idles with the air conditioning on maximum, and have the cooling fan and filter checked soon. If a battery temperature warning appears, turn the car off and let it cool before continuing. Ignoring it can permanently damage the pack." },
    { q: "Do you speak with me before doing any repairs?", a: "Yes. We diagnose first, then explain the findings and quote the work. Nothing proceeds without your approval, and we are happy to answer questions about why a repair is recommended." },
    { q: "Can a hybrid brake actuator be dangerous if it fails?", a: "It can affect braking assist and ABS, so a failing actuator is a safety concern. Symptoms include a constantly running pump, a hard or strange pedal and BRAKE or VSC warnings. Have it inspected promptly rather than waiting for a dash light." },
  ],
  'hybrid-vehicle-specialist-norco-ca': [
    { q: "Can my Norco hybrid tow a small trailer?", a: "Many hybrids have modest towing limits, and heat is the limiting factor. Check your owner's manual for the rating and have the cooling system, transaxle and brakes in good shape before towing. We can inspect those systems and tell you what needs attention." },
    { q: "Why does my hybrid overheat more in Norco summers?", a: "High ambient heat plus trailer loads or long idles can overwhelm a partly blocked cooling system. Clean the battery fan and filter, check inverter coolant, and avoid heavy loads during the hottest part of the day." },
    { q: "How early should I book before a long trip?", a: "Give yourself at least a week if you want diagnostics plus parts, and call (909) 238-7028 sooner if a warning light is already on. A pre-trip check is much cheaper than a breakdown on the road." },
  ],
  'hybrid-vehicle-specialist-pasadena-ca': [
    { q: "Can you diagnose a hybrid without a dealer in Pasadena?", a: "Yes. We have hybrid-specific scan tools and test procedures for the major brands, and we handle battery, inverter, brake and drivetrain diagnostics here in Upland. No dealer visit is required for the work we do." },
    { q: "How do I know if my Pasadena hybrid needs a new battery or just a fan cleaning?", a: "Heat-related symptoms can come from either. We measure pack temperature, fan operation, airflow and module balance before recommending anything. Cleaning a blocked fan is far cheaper than a battery, so we check that first." },
    { q: "Do you provide a warranty on hybrid repairs?", a: "We stand behind our work and discuss coverage for the specific repair when you approve the estimate. Parts and labor vary by job, so ask (909) 238-7028 for the details that apply to your car." },
  ],
  'hybrid-vehicle-specialist-pomona-ca': [
    { q: "Can you tow my hybrid to your Pomona-area shop?", a: "We do not run a tow service ourselves, but we can help you arrange one and receive the car. Call (909) 238-7028 before sending it so we know what to expect and can reserve time for the diagnosis." },
    { q: "My hybrid has a smell like rotten eggs. Is it the battery?", a: "A sulfur smell often points to the catalytic converter or a rich-running engine, not necessarily the battery. A burning or sweet smell can indicate electrical or coolant problems. Stop driving and have it inspected promptly." },
    { q: "Do you handle fleet or small-business hybrids?", a: "Yes, small fleets are welcome, though scheduling depends on volume. Call us to discuss how many cars you have and what service they need, and we will plan it around your operations." },
  ],
  'hybrid-vehicle-specialist-rosemead-ca': [
    { q: "Can I leave my Rosemead hybrid at your shop for the day?", a: "Yes. Many customers make the half-hour trip once and leave the car while we diagnose and repair it. Tell us your timing when you call (909) 238-7028, and we will plan the work around your day instead of asking you to come back twice." },
    { q: "What does a hybrid battery test involve?", a: "We read block voltages under load, check internal resistance, inspect the cooling fan and filter, and review fault history. That tells us whether the pack is healthy, has a few weak modules, or needs replacement. You get the findings in plain terms." },
    { q: "Is a flashing check-engine light on my hybrid an emergency?", a: "A flashing light often means a misfire, which can damage the catalytic converter if you keep driving. Steady lights are less urgent but still deserve a scan. If the car is shaking or losing power, stop and call for advice rather than push through Rosemead traffic." },
  ],
  'hybrid-vehicle-specialist-rowland-heights-ca': [
    { q: "Why does my hybrid battery seem weaker after driving Rowland Heights hills?", a: "Climbing draws more power and descending relies on regeneration, so a marginal pack is exposed on repeated grades. Weak modules can show as reduced assist, a jumpy charge display or an early warning. A load test tells us whether the pack needs service." },
    { q: "How long does a hybrid battery replacement take at your Upland shop?", a: "With the correct pack in stock, the job commonly takes a few hours, but we confirm after diagnosis and parts check. Rowland Heights customers often drop the car off and pick it up the same day. Call (909) 238-7028 for a realistic window." },
    { q: "Do you work on older hybrids with high miles?", a: "Yes. Many Rowland Heights owners are keeping a Prius or Camry Hybrid well past 150,000 miles, and targeted repairs can make that sensible. We compare the cost of each option against the car's condition and let you decide." },
  ],
  'hybrid-vehicle-specialist-san-dimas-ca': [
    { q: "My older Prius in San Dimas has 180,000 miles. Is a hybrid battery repair still worthwhile?", a: "Often it is. If the car is otherwise solid, a reconditioned pack or module repair can cost far less than a new car. We inspect the cooling system, inverter and brakes too, because a new battery will not fix a separate fault. Call (909) 238-7028 to talk through the numbers." },
    { q: "How do canyon drives affect my hybrid?", a: "Steep climbs draw more electric power and descents push charge back into the pack, so the battery cycles harder than on flat roads. If you notice reduced assist or a hot battery smell after a drive, have it checked before repeating the route." },
    { q: "Do you test the brake system on hybrid cars?", a: "Yes. Actuator noise, pedal feel, ABS operation and brake fluid condition are part of our inspection, because hybrid braking blends friction and regenerative braking. A problem there is a safety issue, not just a comfort item." },
  ],
  'hybrid-vehicle-specialist-san-gabriel-ca': [
    { q: "Can you service a hybrid from San Gabriel on a Saturday?", a: "Weekend availability varies, so call (909) 238-7028 or send a free estimate request with your preferred day. We try to keep Saturday slots for customers who cannot take a weekday off, and we confirm before you make the trip." },
    { q: "My San Gabriel hybrid burns oil. Is that a hybrid issue or an engine issue?", a: "It is usually the gasoline engine, not the electric side, though the two share management systems. We run compression and leak-down tests to find the cause. Depending on the result, a repair, a used engine or a replacement may be the sensible choice." },
    { q: "How can I tell if my battery cooling fan is failing?", a: "Symptoms include a battery that runs hot, extra fan noise, reduced assist in traffic and a warning light. We inspect the fan, filter and ducting during any battery service. Cleaning or replacing a fan is far cheaper than replacing a pack cooked by poor airflow." },
  ],
  'hybrid-vehicle-specialist-victorville-ca': [
    { q: "Is it worth driving from Victorville for hybrid repair?", a: "For specialized hybrid work, many owners think so, because we diagnose and repair battery, inverter and brake systems in one place. For a simple maintenance item, a local shop may be better. Call (909) 238-7028 and we will be honest about it." },
    { q: "How should I prepare for the trip down the hill?", a: "Check tire pressure, coolant and warning lights, and call ahead with your symptoms. Do not attempt the drive with a red triangle, overheating or brake problems. A tow is cheaper than a damaged inverter or battery." },
    { q: "Do you stock hybrid batteries for common models?", a: "We stock some items and can source others, but the correct pack varies by model and year. Giving us your vehicle details before the trip lets us confirm availability." },
  ],
  'hybrid-vehicle-specialist-walnut-ca': [
    { q: "Do you service plug-in hybrids in Walnut?", a: "We service many hybrid systems including some plug-in models, but capability varies. Call (909) 238-7028 with the make, model and year before booking, and we will confirm whether we can help." },
    { q: "How do I know if my hybrid needs a new 12-volt battery?", a: "Slow cranking, random warning lights, a dead accessory mode or a car that will not start are typical signs. We test it as part of every hybrid inspection, because a weak auxiliary battery causes more confusion than almost anything else." },
    { q: "Can you fix an inverter coolant leak?", a: "Yes. We pressure-test the system, find the source, replace the pump or hoses as needed and bleed the air out properly. Air in the inverter loop is a real overheating risk, so it has to be done correctly." },
  ],
};
