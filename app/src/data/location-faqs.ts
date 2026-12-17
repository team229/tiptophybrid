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
    { q: "Do you test and repair hybrid batteries for drivers from Alhambra?", a: "Yes. We service hybrid batteries for Alhambra drivers at our Upland shop, testing modules, cooling performance and connections before discussing repair or replacement. Call (909) 238-7028 to arrange a diagnostic." },
    { q: "How long does a hybrid battery replacement take if I drive in from Alhambra?", a: "The route from Alhambra is about 28 miles, usually roughly 35 to 55 minutes. We diagnose the pack first and confirm parts before setting the work in motion, so you are not making an extra trip; call (909) 238-7028 for a realistic schedule." },
    { q: "Is it safe to drive from Alhambra to your shop if my hybrid shows a warning?", a: "If the hybrid still has normal power, normal temperature and secure brakes, a cautious trip may be possible. If any of those change on the way in from Alhambra, pull over safely and call (909) 238-7028 to discuss a tow." },
  ],
  'hybrid-vehicle-specialist-apple-valley-ca': [
    { q: "Do you offer hybrid battery service for Apple Valley residents?", a: "Yes. We diagnose hybrid packs from Apple Valley, checking block balance, fan operation and stored codes, then explain your repair options. Call (909) 238-7028 to schedule time in our Upland bay." },
    { q: "How long does a hybrid battery replacement take if I drive in from Apple Valley?", a: "Expect about 58 miles and roughly 70 to 100 minutes on the road from Apple Valley. Once the car arrives we verify the diagnosis and parts availability before scheduling the battery work, and we call you with a realistic pickup window." },
    { q: "Is it safe to drive from Apple Valley to your shop if my hybrid shows a warning?", a: "A steady warning light with normal temperature and full power may allow a gentle drive, but a flashing red triangle, overheating, smoke or a soft brake pedal means stop and call (909) 238-7028 about towing from Apple Valley." },
  ],
  'hybrid-vehicle-specialist-arcade-ca': [
    { q: "Can Arcade hybrid owners get battery testing and repair at your shop?", a: "Yes. Drivers from Arcade can book a hybrid battery diagnostic with us in Upland. We measure module balance and cooling fan operation, then outline repair choices and timing; call (909) 238-7028 to start." },
    { q: "What is the drive time from Arcade if I need hybrid battery service?", a: "Give yourself about 28 to 30 miles and roughly 35 to 55 minutes for travel from Arcade. The actual battery service is booked after diagnosis and parts confirmation, so you know how long the car will stay with us before making the trip." },
    { q: "Can I drive my hybrid from Arcade to Upland with a warning light on?", a: "If the hybrid still has normal power, normal temperature and secure brakes, a cautious trip may be possible. If any of those change on the way in from Arcade, pull over safely and call (909) 238-7028 to discuss a tow." },
  ],
  'hybrid-vehicle-specialist-azusa-ca': [
    { q: "Can Azusa hybrid owners get battery testing and repair at your shop?", a: "Yes. Battery testing for Azusa hybrids happens at our Upland shop, where we check block voltages, cooling and fault codes before explaining the options. Call (909) 238-7028 to book a visit." },
    { q: "How long should a Azusa driver allow for the trip to your Upland shop?", a: "Allow about 15 miles and roughly 20 to 35 minutes for the drive from Azusa. Battery replacement timing depends on the diagnosis, pack availability and cooling system condition, and we confirm the plan by phone before you arrive." },
    { q: "Can I drive my hybrid from Azusa to Upland with a warning light on?", a: "If power and temperature are normal, the brake pedal feels secure and no red warning is flashing, a careful drive may be okay. If the car overheats, limits power or smells hot, call (909) 238-7028 and ask about towing instead of taking the route from Azusa." },
  ],
  'hybrid-vehicle-specialist-baldwin-park-ca': [
    { q: "Do you test and repair hybrid batteries for drivers from Baldwin Park?", a: "Yes. We diagnose hybrid packs from Baldwin Park, checking block balance, fan operation and stored codes, then explain your repair options. Call (909) 238-7028 to schedule time in our Upland bay." },
    { q: "How long should a Baldwin Park driver allow for the trip to your Upland shop?", a: "Allow about 18 miles and roughly 25 to 40 minutes for the drive from Baldwin Park. Battery replacement timing depends on the diagnosis, pack availability and cooling system condition, and we confirm the plan by phone before you arrive." },
    { q: "What should I know before driving from Baldwin Park to Upland with a hybrid warning light?", a: "A steady warning with normal temperature and full power is different from a flashing light, loss of power or overheating. For a red triangle, burning smell or brake pedal problems, call (909) 238-7028 from Baldwin Park and arrange a tow rather than risking the trip." },
  ],
  'hybrid-vehicle-specialist-brea-ca': [
    { q: "Do you test and repair hybrid batteries for drivers from Brea?", a: "Yes. We test hybrid battery blocks, cooling fans and high-voltage connections for Brea drivers before recommending reconditioning, module service or full replacement. Call (909) 238-7028 with your model and warning lights to book a diagnostic at our Upland shop." },
    { q: "What is the drive time from Brea if I need hybrid battery service?", a: "Expect about 20 miles and roughly 27 to 45 minutes on the road from Brea. Once the car arrives we verify the diagnosis and parts availability before scheduling the battery work, and we call you with a realistic pickup window." },
    { q: "Can I drive my hybrid from Brea to Upland with a warning light on?", a: "If power and temperature are normal, the brake pedal feels secure and no red warning is flashing, a careful drive may be okay. If the car overheats, limits power or smells hot, call (909) 238-7028 and ask about towing instead of taking the route from Brea." },
  ],
  'hybrid-vehicle-specialist-chino-ca': [
    { q: "Can Chino hybrid owners get battery testing and repair at your shop?", a: "Yes. Chino hybrids come to our Upland shop for battery health checks, cooling inspections and module or pack repair. Call (909) 238-7028 to describe your symptoms so we can prepare for the visit." },
    { q: "How long does a hybrid battery replacement take if I drive in from Chino?", a: "The trip from Chino is about 6 miles and typically roughly 10 to 18 minutes. We prefer to diagnose first and schedule replacement once the correct pack is ready, so call (909) 238-7028 before leaving to confirm the plan." },
    { q: "What should I know before driving from Chino to Upland with a hybrid warning light?", a: "Do not drive if the red triangle is flashing, the engine is overheating or you smell burning. With only a steady warning and normal gauges, drive gently and call (909) 238-7028 from Chino if you are unsure before starting out." },
  ],
  'hybrid-vehicle-specialist-chinohills-ca': [
    { q: "Do you test and repair hybrid batteries for drivers from Chino Hills?", a: "Yes. We diagnose hybrid packs from Chino Hills, checking block balance, fan operation and stored codes, then explain your repair options. Call (909) 238-7028 to schedule time in our Upland bay." },
    { q: "How long does a hybrid battery replacement take if I drive in from Chino Hills?", a: "Expect about 12 miles and roughly 18 to 30 minutes on the road from Chino Hills. Once the car arrives we verify the diagnosis and parts availability before scheduling the battery work, and we call you with a realistic pickup window." },
    { q: "Is it safe to drive from Chino Hills to your shop if my hybrid shows a warning?", a: "Check that the temperature gauge is normal, the car has full power and the brake pedal feels right. If the red triangle flashes, the car overheats or it enters limp mode, call (909) 238-7028 and discuss towing before leaving Chino Hills." },
  ],
  'hybrid-vehicle-specialist-claremont-ca': [
    { q: "Can Claremont hybrid owners get battery testing and repair at your shop?", a: "Yes. We service hybrid batteries for Claremont drivers at our Upland shop, testing modules, cooling performance and connections before discussing repair or replacement. Call (909) 238-7028 to arrange a diagnostic." },
    { q: "How long does a hybrid battery replacement take if I drive in from Claremont?", a: "Allow about 3 miles and roughly 6 to 12 minutes for the drive from Claremont. Battery replacement timing depends on the diagnosis, pack availability and cooling system condition, and we confirm the plan by phone before you arrive." },
    { q: "Is it safe to drive from Claremont to your shop if my hybrid shows a warning?", a: "If the hybrid still has normal power, normal temperature and secure brakes, a cautious trip may be possible. If any of those change on the way in from Claremont, pull over safely and call (909) 238-7028 to discuss a tow." },
  ],
  'hybrid-vehicle-specialist-colton-ca': [
    { q: "Do you offer hybrid battery service for Colton residents?", a: "Yes. We service hybrid batteries for Colton drivers at our Upland shop, testing modules, cooling performance and connections before discussing repair or replacement. Call (909) 238-7028 to arrange a diagnostic." },
    { q: "How long should a Colton driver allow for the trip to your Upland shop?", a: "Give yourself about 22 miles and roughly 27 to 45 minutes for travel from Colton. The actual battery service is booked after diagnosis and parts confirmation, so you know how long the car will stay with us before making the trip." },
    { q: "Can I drive my hybrid from Colton to Upland with a warning light on?", a: "Do not drive if the red triangle is flashing, the engine is overheating or you smell burning. With only a steady warning and normal gauges, drive gently and call (909) 238-7028 from Colton if you are unsure before starting out." },
  ],
  'hybrid-vehicle-specialist-covina-ca': [
    { q: "Can Covina hybrid owners get battery testing and repair at your shop?", a: "Yes. Drivers from Covina can book a hybrid battery diagnostic with us in Upland. We measure module balance and cooling fan operation, then outline repair choices and timing; call (909) 238-7028 to start." },
    { q: "What is the drive time from Covina if I need hybrid battery service?", a: "The route from Covina is about 14 miles, usually roughly 20 to 35 minutes. We diagnose the pack first and confirm parts before setting the work in motion, so you are not making an extra trip; call (909) 238-7028 for a realistic schedule." },
    { q: "Is it safe to drive from Covina to your shop if my hybrid shows a warning?", a: "Do not drive if the red triangle is flashing, the engine is overheating or you smell burning. With only a steady warning and normal gauges, drive gently and call (909) 238-7028 from Covina if you are unsure before starting out." },
  ],
  'hybrid-vehicle-specialist-diamond-bar-ca': [
    { q: "Do you offer hybrid battery service for Diamond Bar residents?", a: "Yes. Drivers from Diamond Bar can book a hybrid battery diagnostic with us in Upland. We measure module balance and cooling fan operation, then outline repair choices and timing; call (909) 238-7028 to start." },
    { q: "How long should a Diamond Bar driver allow for the trip to your Upland shop?", a: "Expect about 11 miles and roughly 15 to 25 minutes on the road from Diamond Bar. Once the car arrives we verify the diagnosis and parts availability before scheduling the battery work, and we call you with a realistic pickup window." },
    { q: "Can I drive my hybrid from Diamond Bar to Upland with a warning light on?", a: "If power and temperature are normal, the brake pedal feels secure and no red warning is flashing, a careful drive may be okay. If the car overheats, limits power or smells hot, call (909) 238-7028 and ask about towing instead of taking the route from Diamond Bar." },
  ],
  'hybrid-vehicle-specialist-eagle-rock-ca': [
    { q: "Do you offer hybrid battery service for Eagle Rock residents?", a: "Yes. Battery testing for Eagle Rock hybrids happens at our Upland shop, where we check block voltages, cooling and fault codes before explaining the options. Call (909) 238-7028 to book a visit." },
    { q: "What is the drive time from Eagle Rock if I need hybrid battery service?", a: "Expect about 32 miles and roughly 43 to 65 minutes on the road from Eagle Rock. Once the car arrives we verify the diagnosis and parts availability before scheduling the battery work, and we call you with a realistic pickup window." },
    { q: "What should I know before driving from Eagle Rock to Upland with a hybrid warning light?", a: "Check that the temperature gauge is normal, the car has full power and the brake pedal feels right. If the red triangle flashes, the car overheats or it enters limp mode, call (909) 238-7028 and discuss towing before leaving Eagle Rock." },
  ],
  'hybrid-vehicle-specialist-eastvale-ca': [
    { q: "Can Eastvale hybrid owners get battery testing and repair at your shop?", a: "Yes. We test hybrid battery blocks, cooling fans and high-voltage connections for Eastvale drivers before recommending reconditioning, module service or full replacement. Call (909) 238-7028 with your model and warning lights to book a diagnostic at our Upland shop." },
    { q: "How long should a Eastvale driver allow for the trip to your Upland shop?", a: "The route from Eastvale is about 15 miles, usually roughly 24 to 40 minutes. We diagnose the pack first and confirm parts before setting the work in motion, so you are not making an extra trip; call (909) 238-7028 for a realistic schedule." },
    { q: "What should I know before driving from Eastvale to Upland with a hybrid warning light?", a: "Do not drive if the red triangle is flashing, the engine is overheating or you smell burning. With only a steady warning and normal gauges, drive gently and call (909) 238-7028 from Eastvale if you are unsure before starting out." },
  ],
  'hybrid-vehicle-specialist-garden-grove-ca': [
    { q: "Do you test and repair hybrid batteries for drivers from Garden Grove?", a: "Yes. Battery testing for Garden Grove hybrids happens at our Upland shop, where we check block voltages, cooling and fault codes before explaining the options. Call (909) 238-7028 to book a visit." },
    { q: "What is the drive time from Garden Grove if I need hybrid battery service?", a: "Allow about 35 miles and roughly 45 to 70 minutes for the drive from Garden Grove. Battery replacement timing depends on the diagnosis, pack availability and cooling system condition, and we confirm the plan by phone before you arrive." },
    { q: "What should I know before driving from Garden Grove to Upland with a hybrid warning light?", a: "Check that the temperature gauge is normal, the car has full power and the brake pedal feels right. If the red triangle flashes, the car overheats or it enters limp mode, call (909) 238-7028 and discuss towing before leaving Garden Grove." },
  ],
  'hybrid-vehicle-specialist-glendora-ca': [
    { q: "Do you offer hybrid battery service for Glendora residents?", a: "Yes. We test hybrid battery blocks, cooling fans and high-voltage connections for Glendora drivers before recommending reconditioning, module service or full replacement. Call (909) 238-7028 with your model and warning lights to book a diagnostic at our Upland shop." },
    { q: "How long should a Glendora driver allow for the trip to your Upland shop?", a: "The route from Glendora is about 12 miles, usually roughly 20 to 35 minutes. We diagnose the pack first and confirm parts before setting the work in motion, so you are not making an extra trip; call (909) 238-7028 for a realistic schedule." },
    { q: "Is it safe to drive from Glendora to your shop if my hybrid shows a warning?", a: "Do not drive if the red triangle is flashing, the engine is overheating or you smell burning. With only a steady warning and normal gauges, drive gently and call (909) 238-7028 from Glendora if you are unsure before starting out." },
  ],
  'hybrid-vehicle-specialist-hesperia-ca': [
    { q: "Do you test and repair hybrid batteries for drivers from Hesperia?", a: "Yes. We test hybrid battery blocks, cooling fans and high-voltage connections for Hesperia drivers before recommending reconditioning, module service or full replacement. Call (909) 238-7028 with your model and warning lights to book a diagnostic at our Upland shop." },
    { q: "How long should a Hesperia driver allow for the trip to your Upland shop?", a: "Give yourself about 47 miles and roughly 56 to 85 minutes for travel from Hesperia. The actual battery service is booked after diagnosis and parts confirmation, so you know how long the car will stay with us before making the trip." },
    { q: "Can I drive my hybrid from Hesperia to Upland with a warning light on?", a: "If the hybrid still has normal power, normal temperature and secure brakes, a cautious trip may be possible. If any of those change on the way in from Hesperia, pull over safely and call (909) 238-7028 to discuss a tow." },
  ],
  'hybrid-vehicle-specialist-jurupa-valley-ca': [
    { q: "Do you offer hybrid battery service for Jurupa Valley residents?", a: "Yes. We diagnose hybrid packs from Jurupa Valley, checking block balance, fan operation and stored codes, then explain your repair options. Call (909) 238-7028 to schedule time in our Upland bay." },
    { q: "How long does a hybrid battery replacement take if I drive in from Jurupa Valley?", a: "Expect about 19 miles and roughly 28 to 45 minutes on the road from Jurupa Valley. Once the car arrives we verify the diagnosis and parts availability before scheduling the battery work, and we call you with a realistic pickup window." },
    { q: "What should I know before driving from Jurupa Valley to Upland with a hybrid warning light?", a: "Do not drive if the red triangle is flashing, the engine is overheating or you smell burning. With only a steady warning and normal gauges, drive gently and call (909) 238-7028 from Jurupa Valley if you are unsure before starting out." },
  ],
  'hybrid-vehicle-specialist-la-crescenta-ca': [
    { q: "Can La Crescenta hybrid owners get battery testing and repair at your shop?", a: "Yes. La Crescenta hybrids come to our Upland shop for battery health checks, cooling inspections and module or pack repair. Call (909) 238-7028 to describe your symptoms so we can prepare for the visit." },
    { q: "How long should a La Crescenta driver allow for the trip to your Upland shop?", a: "Allow about 37 miles and roughly 48 to 70 minutes for the drive from La Crescenta. Battery replacement timing depends on the diagnosis, pack availability and cooling system condition, and we confirm the plan by phone before you arrive." },
    { q: "Is it safe to drive from La Crescenta to your shop if my hybrid shows a warning?", a: "If the hybrid still has normal power, normal temperature and secure brakes, a cautious trip may be possible. If any of those change on the way in from La Crescenta, pull over safely and call (909) 238-7028 to discuss a tow." },
  ],
  'hybrid-vehicle-specialist-la-habra-ca': [
    { q: "Do you offer hybrid battery service for La Habra residents?", a: "Yes. We diagnose hybrid packs from La Habra, checking block balance, fan operation and stored codes, then explain your repair options. Call (909) 238-7028 to schedule time in our Upland bay." },
    { q: "What is the drive time from La Habra if I need hybrid battery service?", a: "Give yourself about 23 miles and roughly 31 to 50 minutes for travel from La Habra. The actual battery service is booked after diagnosis and parts confirmation, so you know how long the car will stay with us before making the trip." },
    { q: "Is it safe to drive from La Habra to your shop if my hybrid shows a warning?", a: "If power and temperature are normal, the brake pedal feels secure and no red warning is flashing, a careful drive may be okay. If the car overheats, limits power or smells hot, call (909) 238-7028 and ask about towing instead of taking the route from La Habra." },
  ],
  'hybrid-vehicle-specialist-la-puente-ca': [
    { q: "Do you test and repair hybrid batteries for drivers from La Puente?", a: "Yes. Battery testing for La Puente hybrids happens at our Upland shop, where we check block voltages, cooling and fault codes before explaining the options. Call (909) 238-7028 to book a visit." },
    { q: "How long should a La Puente driver allow for the trip to your Upland shop?", a: "Plan for about 19 miles and roughly 27 to 42 minutes each way, depending on traffic. The repair itself is scheduled after we confirm the diagnosis and have the right parts, so call (909) 238-7028 to confirm drop-off and pickup timing before leaving La Puente." },
    { q: "What should I know before driving from La Puente to Upland with a hybrid warning light?", a: "Check that the temperature gauge is normal, the car has full power and the brake pedal feels right. If the red triangle flashes, the car overheats or it enters limp mode, call (909) 238-7028 and discuss towing before leaving La Puente." },
  ],
  'hybrid-vehicle-specialist-la-verne-ca': [
    { q: "Do you test and repair hybrid batteries for drivers from La Verne?", a: "Yes. We test hybrid battery blocks, cooling fans and high-voltage connections for La Verne drivers before recommending reconditioning, module service or full replacement. Call (909) 238-7028 with your model and warning lights to book a diagnostic at our Upland shop." },
    { q: "How long should a La Verne driver allow for the trip to your Upland shop?", a: "Allow about 6 miles and roughly 10 to 18 minutes for the drive from La Verne. Battery replacement timing depends on the diagnosis, pack availability and cooling system condition, and we confirm the plan by phone before you arrive." },
    { q: "What should I know before driving from La Verne to Upland with a hybrid warning light?", a: "If power and temperature are normal, the brake pedal feels secure and no red warning is flashing, a careful drive may be okay. If the car overheats, limits power or smells hot, call (909) 238-7028 and ask about towing instead of taking the route from La Verne." },
  ],
  'hybrid-vehicle-specialist-loma-linda-ca': [
    { q: "Can Loma Linda hybrid owners get battery testing and repair at your shop?", a: "Yes. We service hybrid batteries for Loma Linda drivers at our Upland shop, testing modules, cooling performance and connections before discussing repair or replacement. Call (909) 238-7028 to arrange a diagnostic." },
    { q: "How long does a hybrid battery replacement take if I drive in from Loma Linda?", a: "Allow about 27 miles and roughly 34 to 50 minutes for the drive from Loma Linda. Battery replacement timing depends on the diagnosis, pack availability and cooling system condition, and we confirm the plan by phone before you arrive." },
    { q: "What should I know before driving from Loma Linda to Upland with a hybrid warning light?", a: "If the hybrid still has normal power, normal temperature and secure brakes, a cautious trip may be possible. If any of those change on the way in from Loma Linda, pull over safely and call (909) 238-7028 to discuss a tow." },
  ],
  'hybrid-vehicle-specialist-los-feliz-ca': [
    { q: "Can Los Feliz hybrid owners get battery testing and repair at your shop?", a: "Yes. We service hybrid batteries for Los Feliz drivers at our Upland shop, testing modules, cooling performance and connections before discussing repair or replacement. Call (909) 238-7028 to arrange a diagnostic." },
    { q: "How long should a Los Feliz driver allow for the trip to your Upland shop?", a: "Allow about 39 miles and roughly 50 to 75 minutes for the drive from Los Feliz. Battery replacement timing depends on the diagnosis, pack availability and cooling system condition, and we confirm the plan by phone before you arrive." },
    { q: "What should I know before driving from Los Feliz to Upland with a hybrid warning light?", a: "A steady warning light with normal temperature and full power may allow a gentle drive, but a flashing red triangle, overheating, smoke or a soft brake pedal means stop and call (909) 238-7028 about towing from Los Feliz." },
  ],
  'hybrid-vehicle-specialist-monrovia-ca': [
    { q: "Can Monrovia hybrid owners get battery testing and repair at your shop?", a: "Yes. Drivers from Monrovia can book a hybrid battery diagnostic with us in Upland. We measure module balance and cooling fan operation, then outline repair choices and timing; call (909) 238-7028 to start." },
    { q: "How long does a hybrid battery replacement take if I drive in from Monrovia?", a: "Plan for about 20 miles and roughly 29 to 45 minutes each way, depending on traffic. The repair itself is scheduled after we confirm the diagnosis and have the right parts, so call (909) 238-7028 to confirm drop-off and pickup timing before leaving Monrovia." },
    { q: "Can I drive my hybrid from Monrovia to Upland with a warning light on?", a: "A steady warning with normal temperature and full power is different from a flashing light, loss of power or overheating. For a red triangle, burning smell or brake pedal problems, call (909) 238-7028 from Monrovia and arrange a tow rather than risking the trip." },
  ],
  'hybrid-vehicle-specialist-montclair-ca': [
    { q: "Do you test and repair hybrid batteries for drivers from Montclair?", a: "Yes. We diagnose hybrid packs from Montclair, checking block balance, fan operation and stored codes, then explain your repair options. Call (909) 238-7028 to schedule time in our Upland bay." },
    { q: "How long should a Montclair driver allow for the trip to your Upland shop?", a: "The route from Montclair is about 1.5 miles, usually roughly 5 to 10 minutes. We diagnose the pack first and confirm parts before setting the work in motion, so you are not making an extra trip; call (909) 238-7028 for a realistic schedule." },
    { q: "What should I know before driving from Montclair to Upland with a hybrid warning light?", a: "Do not drive if the red triangle is flashing, the engine is overheating or you smell burning. With only a steady warning and normal gauges, drive gently and call (909) 238-7028 from Montclair if you are unsure before starting out." },
  ],
  'hybrid-vehicle-specialist-monterey-park-ca': [
    { q: "Can Monterey Park hybrid owners get battery testing and repair at your shop?", a: "Yes. We test hybrid battery blocks, cooling fans and high-voltage connections for Monterey Park drivers before recommending reconditioning, module service or full replacement. Call (909) 238-7028 with your model and warning lights to book a diagnostic at our Upland shop." },
    { q: "How long should a Monterey Park driver allow for the trip to your Upland shop?", a: "The route from Monterey Park is about 28 miles, usually roughly 36 to 55 minutes. We diagnose the pack first and confirm parts before setting the work in motion, so you are not making an extra trip; call (909) 238-7028 for a realistic schedule." },
    { q: "Can I drive my hybrid from Monterey Park to Upland with a warning light on?", a: "Check that the temperature gauge is normal, the car has full power and the brake pedal feels right. If the red triangle flashes, the car overheats or it enters limp mode, call (909) 238-7028 and discuss towing before leaving Monterey Park." },
  ],
  'hybrid-vehicle-specialist-norco-ca': [
    { q: "Do you test and repair hybrid batteries for drivers from Norco?", a: "Yes. We diagnose hybrid packs from Norco, checking block balance, fan operation and stored codes, then explain your repair options. Call (909) 238-7028 to schedule time in our Upland bay." },
    { q: "How long does a hybrid battery replacement take if I drive in from Norco?", a: "The trip from Norco is about 19 miles and typically roughly 30 to 45 minutes. We prefer to diagnose first and schedule replacement once the correct pack is ready, so call (909) 238-7028 before leaving to confirm the plan." },
    { q: "Can I drive my hybrid from Norco to Upland with a warning light on?", a: "A steady warning light with normal temperature and full power may allow a gentle drive, but a flashing red triangle, overheating, smoke or a soft brake pedal means stop and call (909) 238-7028 about towing from Norco." },
  ],
  'hybrid-vehicle-specialist-pasadena-ca': [
    { q: "Do you offer hybrid battery service for Pasadena residents?", a: "Yes. We diagnose hybrid packs from Pasadena, checking block balance, fan operation and stored codes, then explain your repair options. Call (909) 238-7028 to schedule time in our Upland bay." },
    { q: "How long does a hybrid battery replacement take if I drive in from Pasadena?", a: "The trip from Pasadena is about 28 miles and typically roughly 38 to 55 minutes. We prefer to diagnose first and schedule replacement once the correct pack is ready, so call (909) 238-7028 before leaving to confirm the plan." },
    { q: "Is it safe to drive from Pasadena to your shop if my hybrid shows a warning?", a: "If the hybrid still has normal power, normal temperature and secure brakes, a cautious trip may be possible. If any of those change on the way in from Pasadena, pull over safely and call (909) 238-7028 to discuss a tow." },
  ],
  'hybrid-vehicle-specialist-pomona-ca': [
    { q: "Can Pomona hybrid owners get battery testing and repair at your shop?", a: "Yes. Pomona hybrids come to our Upland shop for battery health checks, cooling inspections and module or pack repair. Call (909) 238-7028 to describe your symptoms so we can prepare for the visit." },
    { q: "What is the drive time from Pomona if I need hybrid battery service?", a: "Expect about 6 miles and roughly 10 to 18 minutes on the road from Pomona. Once the car arrives we verify the diagnosis and parts availability before scheduling the battery work, and we call you with a realistic pickup window." },
    { q: "What should I know before driving from Pomona to Upland with a hybrid warning light?", a: "Do not drive if the red triangle is flashing, the engine is overheating or you smell burning. With only a steady warning and normal gauges, drive gently and call (909) 238-7028 from Pomona if you are unsure before starting out." },
  ],
  'hybrid-vehicle-specialist-rosemead-ca': [
    { q: "Can Rosemead hybrid owners get battery testing and repair at your shop?", a: "Yes. We service hybrid batteries for Rosemead drivers at our Upland shop, testing modules, cooling performance and connections before discussing repair or replacement. Call (909) 238-7028 to arrange a diagnostic." },
    { q: "What is the drive time from Rosemead if I need hybrid battery service?", a: "Allow about 24 miles and roughly 31 to 48 minutes for the drive from Rosemead. Battery replacement timing depends on the diagnosis, pack availability and cooling system condition, and we confirm the plan by phone before you arrive." },
    { q: "Is it safe to drive from Rosemead to your shop if my hybrid shows a warning?", a: "A steady warning light with normal temperature and full power may allow a gentle drive, but a flashing red triangle, overheating, smoke or a soft brake pedal means stop and call (909) 238-7028 about towing from Rosemead." },
  ],
  'hybrid-vehicle-specialist-rowland-heights-ca': [
    { q: "Do you test and repair hybrid batteries for drivers from Rowland Heights?", a: "Yes. We diagnose hybrid packs from Rowland Heights, checking block balance, fan operation and stored codes, then explain your repair options. Call (909) 238-7028 to schedule time in our Upland bay." },
    { q: "How long does a hybrid battery replacement take if I drive in from Rowland Heights?", a: "Allow about 18 miles and roughly 24 to 38 minutes for the drive from Rowland Heights. Battery replacement timing depends on the diagnosis, pack availability and cooling system condition, and we confirm the plan by phone before you arrive." },
    { q: "Can I drive my hybrid from Rowland Heights to Upland with a warning light on?", a: "If the hybrid still has normal power, normal temperature and secure brakes, a cautious trip may be possible. If any of those change on the way in from Rowland Heights, pull over safely and call (909) 238-7028 to discuss a tow." },
  ],
  'hybrid-vehicle-specialist-san-dimas-ca': [
    { q: "Do you offer hybrid battery service for San Dimas residents?", a: "Yes. Battery testing for San Dimas hybrids happens at our Upland shop, where we check block voltages, cooling and fault codes before explaining the options. Call (909) 238-7028 to book a visit." },
    { q: "What is the drive time from San Dimas if I need hybrid battery service?", a: "The trip from San Dimas is about 8 miles and typically roughly 13 to 22 minutes. We prefer to diagnose first and schedule replacement once the correct pack is ready, so call (909) 238-7028 before leaving to confirm the plan." },
    { q: "What should I know before driving from San Dimas to Upland with a hybrid warning light?", a: "Do not drive if the red triangle is flashing, the engine is overheating or you smell burning. With only a steady warning and normal gauges, drive gently and call (909) 238-7028 from San Dimas if you are unsure before starting out." },
  ],
  'hybrid-vehicle-specialist-san-gabriel-ca': [
    { q: "Do you test and repair hybrid batteries for drivers from San Gabriel?", a: "Yes. San Gabriel hybrids come to our Upland shop for battery health checks, cooling inspections and module or pack repair. Call (909) 238-7028 to describe your symptoms so we can prepare for the visit." },
    { q: "How long should a San Gabriel driver allow for the trip to your Upland shop?", a: "Allow about 27 miles and roughly 36 to 55 minutes for the drive from San Gabriel. Battery replacement timing depends on the diagnosis, pack availability and cooling system condition, and we confirm the plan by phone before you arrive." },
    { q: "What should I know before driving from San Gabriel to Upland with a hybrid warning light?", a: "If the hybrid still has normal power, normal temperature and secure brakes, a cautious trip may be possible. If any of those change on the way in from San Gabriel, pull over safely and call (909) 238-7028 to discuss a tow." },
  ],
  'hybrid-vehicle-specialist-victorville-ca': [
    { q: "Can Victorville hybrid owners get battery testing and repair at your shop?", a: "Yes. We diagnose hybrid packs from Victorville, checking block balance, fan operation and stored codes, then explain your repair options. Call (909) 238-7028 to schedule time in our Upland bay." },
    { q: "What is the drive time from Victorville if I need hybrid battery service?", a: "Give yourself about 53 miles and roughly 61 to 95 minutes for travel from Victorville. The actual battery service is booked after diagnosis and parts confirmation, so you know how long the car will stay with us before making the trip." },
    { q: "Can I drive my hybrid from Victorville to Upland with a warning light on?", a: "A steady warning with normal temperature and full power is different from a flashing light, loss of power or overheating. For a red triangle, burning smell or brake pedal problems, call (909) 238-7028 from Victorville and arrange a tow rather than risking the trip." },
  ],
  'hybrid-vehicle-specialist-walnut-ca': [
    { q: "Can Walnut hybrid owners get battery testing and repair at your shop?", a: "Yes. Battery testing for Walnut hybrids happens at our Upland shop, where we check block voltages, cooling and fault codes before explaining the options. Call (909) 238-7028 to book a visit." },
    { q: "How long does a hybrid battery replacement take if I drive in from Walnut?", a: "Give yourself about 13 miles and roughly 18 to 32 minutes for travel from Walnut. The actual battery service is booked after diagnosis and parts confirmation, so you know how long the car will stay with us before making the trip." },
    { q: "Can I drive my hybrid from Walnut to Upland with a warning light on?", a: "If the hybrid still has normal power, normal temperature and secure brakes, a cautious trip may be possible. If any of those change on the way in from Walnut, pull over safely and call (909) 238-7028 to discuss a tow." },
  ],
};
