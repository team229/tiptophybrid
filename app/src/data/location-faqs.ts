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
};
