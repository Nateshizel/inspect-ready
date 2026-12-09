// 12 groups, 73 lessons. Plain-language summaries of HUD NSPIRE standards.
// Study aid only. Check each lesson against the full standard at hud.gov/reac/nspire-standards.

export type Area = "U" | "I" | "O";
export type Lesson = { id: number; title: string; areas: string; simple: string; checks: string };
export type Category = { id: number; name: string; blurb: string; lessons: Lesson[] };

export const CATEGORIES: Category[] = [
  {
    "id": 0,
    "name": "Start here",
    "blurb": "What NSPIRE is and the big rules every inspector uses.",
    "lessons": [
      {
        "id": 0,
        "title": "What is NSPIRE?",
        "areas": "",
        "simple": "NSPIRE is the rulebook HUD uses to check that homes paid for with government help are safe and work right.",
        "checks": "It covers public housing, multifamily, and voucher homes. One rulebook for all of them."
      },
      {
        "id": 1,
        "title": "The three places you check",
        "areas": "",
        "simple": "You check three places: inside the home (Unit), inside the building but outside the home (Inside), and outside the building (Outside).",
        "checks": "Every standard tells you which of the three places it covers."
      },
      {
        "id": 2,
        "title": "How bad is it? Four levels",
        "areas": "",
        "simple": "Every problem gets a label: Life-Threatening, Severe, Moderate, or Low. Life-Threatening is the worst.",
        "checks": "The label decides how fast the problem must be fixed."
      },
      {
        "id": 3,
        "title": "How fast it must be fixed",
        "areas": "",
        "simple": "Life-Threatening: 24 hours. Severe: 24 hours in public housing, 30 days for vouchers. Moderate: 30 days. Low: 60 days in public housing, and it passes for vouchers.",
        "checks": "Always know which program the home is in. Vouchers: Severe and Moderate items get 30 days or a PHA-approved extension. Public housing: a standard or HUD can set a different time, and HUD can approve a longer time for a permanent repair."
      },
      {
        "id": 4,
        "title": "Must-have items",
        "areas": "",
        "simple": "Some things must be in every home, like smoke alarms, hot and cold water, and safe outlets near water.",
        "checks": "These are called affirmative requirements. If one is missing, it is a problem even when nothing is broken."
      },
      {
        "id": 5,
        "title": "How to read a standard",
        "areas": "",
        "simple": "Each standard tells you what the item is for, what problems to look for, and how serious each problem is.",
        "checks": "Read the deficiency criteria word for word. Do not guess."
      }
    ]
  },
  {
    "id": 1,
    "name": "Fire and life safety",
    "blurb": "Things that warn people, stop fires, and help everyone get out.",
    "lessons": [
      {
        "id": 0,
        "title": "Smoke alarm",
        "areas": "UI",
        "simple": "A smoke alarm beeps loud when there is smoke, so people wake up and get out.",
        "checks": "Is it there, in the right spot, not covered, and does it sound or flash when tested? Needed on each level, inside each bedroom, and within 21 feet of any bedroom door along the path of travel. If a door separates that alarm from the living area, add one on the living-area side. For vouchers, alarms must be hardwired or sealed 10-year battery units."
      },
      {
        "id": 1,
        "title": "Carbon monoxide alarm",
        "areas": "UI",
        "simple": "Carbon monoxide is a gas you cannot see or smell. This alarm warns you before it makes you sick.",
        "checks": "Is it there where required, not blocked, and does it alarm when tested? Needed near or in each bedroom when the home has a fuel-burning appliance or fireplace, is served by a furnace elsewhere, has a fuel-burning source elsewhere in the building, or is within one story of an attached garage. A missing alarm is a Unit item only."
      },
      {
        "id": 2,
        "title": "Fire extinguisher",
        "areas": "UIO",
        "simple": "A fire extinguisher sprays stuff that puts out small fires.",
        "checks": "Is it where it belongs, ready to use, and not damaged? A service tag over 1 year old fails. A gauge outside the green zone fails. Resident-owned extinguishers are not checked."
      },
      {
        "id": 3,
        "title": "Sprinkler assembly",
        "areas": "UIO",
        "simple": "Sprinklers on the ceiling spray water if there is a fire.",
        "checks": "Look for sprinkler heads that are painted over, blocked, damaged, or leaking. Anything within 18 inches of a sprinkler head fails. Paint or debris covering 75% or more of a head fails."
      },
      {
        "id": 4,
        "title": "Door: fire labeled",
        "areas": "UI",
        "simple": "Some doors are built to slow a fire down. They have a special label.",
        "checks": "Does it close and latch by itself? Any holes or damage?"
      },
      {
        "id": 5,
        "title": "Exit sign",
        "areas": "IO",
        "simple": "Exit signs light up to show the way out.",
        "checks": "Is it there where needed, lit, and easy to see?"
      },
      {
        "id": 6,
        "title": "Fire escape",
        "areas": "O",
        "simple": "A fire escape is an outside stair or ladder for getting out during a fire.",
        "checks": "Are any parts broken or missing? A blocked fire escape, or a blocked window or door to it, is written up under Egress instead."
      },
      {
        "id": 7,
        "title": "Egress",
        "areas": "UIO",
        "simple": "Egress means a way out. Every home needs a clear way to get out in an emergency.",
        "checks": "Is the path or exit window blocked or hard to open?"
      },
      {
        "id": 8,
        "title": "Flammable and combustible items",
        "areas": "UIO",
        "simple": "Things that burn easily, like gas cans or oily rags, must stay away from heat.",
        "checks": "Are they stored near heaters, stoves, or water heaters? The distance that matters is 3 feet from a heater or a fuel-burning water heater."
      },
      {
        "id": 9,
        "title": "Call-for-aid system",
        "areas": "UI",
        "simple": "A call-for-aid is a cord or button people pull to get help, often in senior housing.",
        "checks": "Does it work? Is it blocked or tied up where no one can reach it? The pull cord must reach within 6 inches of the floor."
      }
    ]
  },
  {
    "id": 2,
    "name": "Electricity and lights",
    "blurb": "Power and light that are safe to touch and use.",
    "lessons": [
      {
        "id": 0,
        "title": "Wires, outlets, and switches",
        "areas": "UIO",
        "simple": "Wires, outlets, and switches carry power. They must be covered so no one gets shocked.",
        "checks": "Look for bare wires, missing cover plates, burn marks, and outlets that do not work."
      },
      {
        "id": 1,
        "title": "GFCI and AFCI protection",
        "areas": "UIO",
        "simple": "GFCI and AFCI are safety switches. They shut power off fast to stop shocks and fires.",
        "checks": "Unit and Inside: outlets within 6 feet of a sink, tub, shower, faucet, or toilet in the same room need GFCI. Outside: every outlet needs GFCI. AFCI is not required, but test it if it is there. Outlets for big appliances and outlets inside a cabinet under the counter do not count. Press test, then reset."
      },
      {
        "id": 2,
        "title": "Service panel",
        "areas": "UIO",
        "simple": "The service panel is the box of breakers that controls power for the home.",
        "checks": "Can you reach it? Any open slots, missing covers, or burn marks?"
      },
      {
        "id": 3,
        "title": "Minimum outlets and lighting",
        "areas": "U",
        "simple": "Every room people live in needs two working outlets, or one outlet and a light fixed to the wall or ceiling.",
        "checks": "Count the outlets and lights in each room people live in. Habitable rooms are rooms for living, sleeping, eating, or cooking. Bathrooms, halls, and closets do not count."
      },
      {
        "id": 4,
        "title": "Interior lighting",
        "areas": "UI",
        "simple": "Lights inside must turn on and be safely attached.",
        "checks": "Do they work? Any hanging, broken, or missing parts? Must-have: at least one permanent light fixture in the kitchen and one in the bathroom."
      },
      {
        "id": 5,
        "title": "Exterior lighting",
        "areas": "O",
        "simple": "Outside lights help people see at night and stay safe.",
        "checks": "Do they work, and are they attached?"
      },
      {
        "id": 6,
        "title": "Backup lighting",
        "areas": "IO",
        "simple": "Backup lights turn on when the power goes out, so people can find the exit.",
        "checks": "Do they turn on when tested?"
      }
    ]
  },
  {
    "id": 3,
    "name": "Water, gas, and leaks",
    "blurb": "Water should stay in pipes. Gas should never leak.",
    "lessons": [
      {
        "id": 0,
        "title": "Water leaks",
        "areas": "UIO",
        "simple": "Water should stay inside pipes. Drips and puddles cause mold and damage.",
        "checks": "Look under sinks, around toilets, and on ceilings for drips or stains."
      },
      {
        "id": 1,
        "title": "Gas or oil leaks",
        "areas": "UIO",
        "simple": "A gas leak can catch fire or make people sick. It is very dangerous.",
        "checks": "Smell for gas and look for oil leaks. Report a gas smell right away."
      },
      {
        "id": 2,
        "title": "Sewage leaks",
        "areas": "UIO",
        "simple": "Sewage is dirty water from toilets and drains. It must never leak out.",
        "checks": "Look and smell for backups, overflows, or broken sewer pipes."
      },
      {
        "id": 3,
        "title": "Drains",
        "areas": "UIO",
        "simple": "This standard is about floor drains and condensate drains (the drain line from an air conditioner or furnace).",
        "checks": "Is a floor drain or condensate drain fully blocked? That is Moderate. Sink and tub drains are checked under Sink and Bathtub and Shower."
      },
      {
        "id": 4,
        "title": "Water heater",
        "areas": "UIO",
        "simple": "The water heater makes hot water. It needs safety parts so it does not burst.",
        "checks": "Check for leaks, the pressure relief valve and its pipe, and safe venting."
      }
    ]
  },
  {
    "id": 4,
    "name": "Heating, air, and venting",
    "blurb": "Keeping air warm, cool, and fresh.",
    "lessons": [
      {
        "id": 0,
        "title": "Heating and cooling (HVAC)",
        "areas": "UIO",
        "simple": "HVAC means heating and cooling. Homes must stay warm enough in cold months.",
        "checks": "Is there a permanent heater that works? Is it damaged or unsafe? It depends on the season. October 1 to March 31: no working heat, or a room below 64°F, is Life-Threatening; 64 to 67.9°F is Severe. April 1 to September 30: missing or broken permanent heat is Moderate. Heating items do not apply in Hawaii, Puerto Rico, Guam, American Samoa, the U.S. Virgin Islands, or the Northern Mariana Islands."
      },
      {
        "id": 1,
        "title": "Ventilation",
        "areas": "UI",
        "simple": "Fans and vents push wet or smelly air out, like in bathrooms.",
        "checks": "Does the fan or window work? Is the vent blocked?"
      },
      {
        "id": 2,
        "title": "Dryer exhaust vent",
        "areas": "UIO",
        "simple": "A dryer vent carries hot, linty air outside. Lint can start fires.",
        "checks": "Is the vent connected, not crushed, and not stuffed with lint?"
      },
      {
        "id": 3,
        "title": "Chimney",
        "areas": "UIO",
        "simple": "A chimney lets smoke from a fireplace go outside.",
        "checks": "Look for cracks, missing pieces, or blockages."
      }
    ]
  },
  {
    "id": 5,
    "name": "Kitchen and bathroom",
    "blurb": "The rooms where people cook, clean, and wash.",
    "lessons": [
      {
        "id": 0,
        "title": "Cooking appliance",
        "areas": "UI",
        "simple": "Every kitchen needs a stove or another way to cook food.",
        "checks": "Do the burners and oven work? Any missing knobs or gas smells? A microwave counts as the main cooking appliance only if no range or oven was ever installed."
      },
      {
        "id": 1,
        "title": "Refrigerator",
        "areas": "UI",
        "simple": "The fridge keeps food cold so it does not spoil.",
        "checks": "Does it stay cold? Do the doors seal?"
      },
      {
        "id": 2,
        "title": "Food preparation area",
        "areas": "UI",
        "simple": "There must be a clean, safe space to make food.",
        "checks": "Is the counter there and in one piece?"
      },
      {
        "id": 3,
        "title": "Cabinets and storage",
        "areas": "UI",
        "simple": "Cabinets hold food and dishes. They should be safe to use.",
        "checks": "Are doors, drawers, or shelves missing or broken?"
      },
      {
        "id": 4,
        "title": "Sink",
        "areas": "UI",
        "simple": "Sinks need hot and cold running water and must drain.",
        "checks": "Do both taps work? Does it drain? Any leaks?"
      },
      {
        "id": 5,
        "title": "Toilet",
        "areas": "UI",
        "simple": "Every home needs a working toilet in a private room.",
        "checks": "Does it flush? Is it loose, cracked, or leaking?"
      },
      {
        "id": 6,
        "title": "Bathtub and shower",
        "areas": "UI",
        "simple": "People need a working tub or shower to wash.",
        "checks": "Does water run and drain? Any cracks or leaks?"
      },
      {
        "id": 7,
        "title": "Grab bar",
        "areas": "UI",
        "simple": "Grab bars give people something to hold so they do not slip.",
        "checks": "Is it loose or broken?"
      }
    ]
  },
  {
    "id": 6,
    "name": "Walls, floors, doors, windows",
    "blurb": "The parts of a home you see and touch every day.",
    "lessons": [
      {
        "id": 0,
        "title": "Interior walls",
        "areas": "UI",
        "simple": "Walls inside should be solid, with no big holes.",
        "checks": "Look for holes, bulges, or loose pieces. A hole over 2 inches across, or holes adding up to 6 by 6 inches on one wall, fails."
      },
      {
        "id": 1,
        "title": "Ceiling",
        "areas": "UI",
        "simple": "Ceilings should stay up and stay dry.",
        "checks": "Look for holes, sagging, or water stains. A hole over 2 inches across, or holes adding up to 6 by 6 inches, fails."
      },
      {
        "id": 2,
        "title": "Floor",
        "areas": "UI",
        "simple": "Floors should be flat and strong so people do not trip or fall through.",
        "checks": "Look for soft spots, holes, or missing pieces."
      },
      {
        "id": 3,
        "title": "Entry door",
        "areas": "UI",
        "simple": "The front door keeps a home safe and locked.",
        "checks": "Does it close, latch, and lock?"
      },
      {
        "id": 4,
        "title": "Other doors",
        "areas": "UIO",
        "simple": "Doors like bedroom and closet doors should open and close the right way.",
        "checks": "Is it damaged, missing, or unable to close?"
      },
      {
        "id": 5,
        "title": "Window",
        "areas": "UI",
        "simple": "Windows let in light and air, and they must lock.",
        "checks": "Does it open, close, and lock? Is the glass cracked or broken? Windows not designed to open or lock are exempt. A screen hole of 1 inch or more fails."
      },
      {
        "id": 6,
        "title": "Garage door",
        "areas": "UIO",
        "simple": "Garage doors are big and heavy. They must work safely.",
        "checks": "Does it open and close? Is it damaged?"
      }
    ]
  },
  {
    "id": 7,
    "name": "Stairs, rails, and trips",
    "blurb": "Stopping trips, slips, and falls.",
    "lessons": [
      {
        "id": 0,
        "title": "Steps and stairs",
        "areas": "UIO",
        "simple": "Steps must be strong and even so no one falls.",
        "checks": "Look for loose, broken, or missing steps."
      },
      {
        "id": 1,
        "title": "Handrail",
        "areas": "UIO",
        "simple": "A handrail is what you hold when you walk up and down stairs.",
        "checks": "Is it there when needed and tightly attached? Needed at 4 or more risers, and on ramps that rise more than 6 inches. Height is 28 to 42 inches."
      },
      {
        "id": 2,
        "title": "Guardrail",
        "areas": "UIO",
        "simple": "A guardrail stops people from falling off high edges, like balconies.",
        "checks": "Is it there where needed, strong, and not loose? Needed where a walking surface is more than 30 inches above the ground. A missing guardrail is Life-Threatening."
      },
      {
        "id": 3,
        "title": "Trip hazard",
        "areas": "UIO",
        "simple": "A trip hazard is anything that sticks up and can make you fall.",
        "checks": "Look for raised edges in floors and walkways. It counts at a 3/4 inch change in height or a 2 inch gap."
      },
      {
        "id": 4,
        "title": "Sharp edges",
        "areas": "UIO",
        "simple": "Sharp edges can cut people.",
        "checks": "Look for broken metal, glass, or rough edges people could touch."
      }
    ]
  },
  {
    "id": 8,
    "name": "Health hazards",
    "blurb": "Things that can make people sick.",
    "lessons": [
      {
        "id": 0,
        "title": "Mold-like substance",
        "areas": "UI",
        "simple": "Mold is a fuzzy growth that comes from wetness. It can make people sick.",
        "checks": "Look for spots on walls and ceilings, then find the water causing it. Add up the area in each room. In a Unit: more than 4 square inches is Moderate, more than 1 square foot is Severe, more than 9 square feet is Life-Threatening."
      },
      {
        "id": 1,
        "title": "Infestation",
        "areas": "UIO",
        "simple": "Infestation means bugs or rodents living in the home, like roaches or mice.",
        "checks": "Look for live bugs, droppings, or chewed holes."
      },
      {
        "id": 2,
        "title": "Lead-based paint hazards",
        "areas": "UIO",
        "simple": "Paint from before 1978 may have lead. Lead dust is very harmful to kids.",
        "checks": "In older homes, look for peeling, chipping, or cracking paint. Over 2 square feet of bad paint per room inside, or over 20 square feet outside, is Severe. For housing built before 1978, paint repair follows the Lead Safe Housing Rule (30 days). Vouchers: only when a child under 6 lives there or is expected to. Project-based vouchers: whether or not there are children."
      },
      {
        "id": 3,
        "title": "Litter",
        "areas": "IO",
        "simple": "Trash lying around brings pests and can hurt people.",
        "checks": "Look for garbage piled up in hallways or outside. It counts at 10 or more small items in a 10 by 10 foot area, or any large thrown-away item."
      }
    ]
  },
  {
    "id": 9,
    "name": "Building structure",
    "blurb": "The bones of the building and big shared systems.",
    "lessons": [
      {
        "id": 0,
        "title": "Structural system",
        "areas": "UIO",
        "simple": "The structure is the building skeleton. It holds everything up.",
        "checks": "Look for big cracks, leaning, or sagging."
      },
      {
        "id": 1,
        "title": "Foundation",
        "areas": "UIO",
        "simple": "The foundation is the base the building sits on.",
        "checks": "Look for large cracks, crumbling, or water getting in."
      },
      {
        "id": 2,
        "title": "Roof",
        "areas": "O",
        "simple": "The roof keeps rain out.",
        "checks": "Look for missing pieces, holes, or clogged gutters."
      },
      {
        "id": 3,
        "title": "Exterior walls",
        "areas": "O",
        "simple": "Outside walls protect the building from weather.",
        "checks": "Look for holes, cracks, or missing siding."
      },
      {
        "id": 4,
        "title": "Elevator",
        "areas": "I",
        "simple": "An elevator carries people between floors.",
        "checks": "Does it work, and do the doors open and close safely?"
      },
      {
        "id": 5,
        "title": "Trash chute",
        "areas": "I",
        "simple": "A trash chute is a tube that drops garbage to a bin below.",
        "checks": "Does the door close? Is it clogged?"
      }
    ]
  },
  {
    "id": 10,
    "name": "Outside and grounds",
    "blurb": "Everything around the building.",
    "lessons": [
      {
        "id": 0,
        "title": "Address and signs",
        "areas": "O",
        "simple": "Building numbers help mail carriers and firefighters find the right place.",
        "checks": "Are the numbers there and easy to read?"
      },
      {
        "id": 1,
        "title": "Fence and gate",
        "areas": "O",
        "simple": "Fences and gates keep areas safe, like pools.",
        "checks": "Are they broken or missing pieces?"
      },
      {
        "id": 2,
        "title": "Parking lot",
        "areas": "O",
        "simple": "Parking lots should be safe to walk and drive on.",
        "checks": "Look for big potholes and standing water."
      },
      {
        "id": 3,
        "title": "Roads and driveways",
        "areas": "O",
        "simple": "Roads and driveways on the property should be safe to drive on.",
        "checks": "Look for big holes or broken pavement."
      },
      {
        "id": 4,
        "title": "Retaining wall",
        "areas": "O",
        "simple": "A retaining wall holds back dirt on a slope.",
        "checks": "Is it leaning, cracked, or falling apart?"
      },
      {
        "id": 5,
        "title": "Sidewalks and ramps",
        "areas": "O",
        "simple": "Paths and ramps should be smooth so people can walk and roll safely.",
        "checks": "Look for cracks, raised edges, or broken pieces."
      },
      {
        "id": 6,
        "title": "Site drainage",
        "areas": "O",
        "simple": "Rain should flow away from the building, not sit in big puddles.",
        "checks": "Look for standing water or washed-out ground."
      }
    ]
  },
  {
    "id": 11,
    "name": "How inspections work",
    "blurb": "What happens before, during, and after.",
    "lessons": [
      {
        "id": 0,
        "title": "Vouchers vs public housing",
        "areas": "",
        "simple": "Voucher homes pass or fail. Public housing and multifamily properties get a score.",
        "checks": "Know which program you are inspecting before you start. A PHA can ask HUD to approve local variations (for example for local codes or climate) and can add Life-Threatening conditions. Approved variations are in the Administrative Plan."
      },
      {
        "id": 1,
        "title": "Before you start",
        "areas": "",
        "simple": "Know the address and the program, and bring your tools, like an outlet tester.",
        "checks": "Plan your path through the Unit, Inside, and Outside."
      },
      {
        "id": 2,
        "title": "After the inspection",
        "areas": "",
        "simple": "Owners get a list of problems and must fix them on time.",
        "checks": "In public housing and multifamily, owners fix Life-Threatening and Severe items within 24 hours, then send proof within 2 business days after that deadline."
      },
      {
        "id": 3,
        "title": "From HQS to NSPIRE",
        "areas": "",
        "simple": "HQS was the old voucher rulebook. NSPIRE replaces it, with a deadline of February 1, 2027.",
        "checks": "Learn the new must-have items, like GFCI outlets near water."
      }
    ]
  }
];

const AREA_NAMES: Record<string, string> = { U: "Unit", I: "Inside", O: "Outside" };
export const whereText = (areas: string) => (areas ? areas.split("").map((a) => AREA_NAMES[a]).join(" · ") : "Basics");
export const lessonKey = (cat: number, id: number) => `${cat}-${id}`;
export const TOTAL_LESSONS = CATEGORIES.reduce((sum, c) => sum + c.lessons.length, 0);
