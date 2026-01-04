// UEX API Response Types

export interface UexCommodity {
  id: number;
  id_parent: number | null;
  name: string;
  code: string;
  slug: string;
  kind: string;
  weight_scu: number | null;
  price_buy: number;
  price_sell: number;
  is_available: number;
  is_visible: number;
  is_raw: number;
  is_refined: number;
  is_harvestable: number;
  date_added: string;
  date_modified: string;
}

export interface UexCommodityPrice {
  id: number;
  id_commodity: number;
  id_terminal: number;
  price_buy: number;
  price_buy_avg: number;
  price_sell: number;
  price_sell_avg: number;
  scu_buy: number;
  scu_buy_avg: number;
  scu_sell: number;
  scu_sell_avg: number;
  status_buy: number;
  status_sell: number;
  commodity_name: string;
  commodity_code: string;
  commodity_slug: string;
  terminal_name: string;
  terminal_code: string;
  terminal_slug: string;
  location_name: string;
  date_modified: string;
}

export interface UexTerminal {
  id: number;
  id_star_system: number;
  id_planet: number | null;
  id_moon: number | null;
  id_space_station: number | null;
  id_outpost: number | null;
  id_city: number | null;
  id_faction: number | null;
  name: string;
  nickname: string | null;
  code: string;
  slug: string;
  type: string;
  mcs: number | null;
  is_available: number;
  is_visible: number;
  is_default_system: number;
  is_affinity_influenceable: number;
  has_loading_dock: number;
  has_docking_port: number;
  has_freight_elevator: number;
  date_added: string;
  date_modified: string;
  star_system_name: string;
  planet_name: string | null;
  moon_name: string | null;
  space_station_name: string | null;
  outpost_name: string | null;
  city_name: string | null;
}

export interface UexPlanet {
  id: number;
  id_star_system: number;
  name: string;
  code: string;
  slug: string;
  is_available: number;
  is_visible: number;
  date_added: string;
  date_modified: string;
  star_system_name: string;
}

export interface UexMoon {
  id: number;
  id_star_system: number;
  id_planet: number;
  name: string;
  code: string;
  slug: string;
  is_available: number;
  is_visible: number;
  date_added: string;
  date_modified: string;
  star_system_name: string;
  planet_name: string;
}

export interface UexCity {
  id: number;
  id_star_system: number;
  id_planet: number | null;
  id_moon: number | null;
  name: string;
  code: string;
  slug: string;
  is_available: number;
  is_visible: number;
  date_added: string;
  date_modified: string;
  star_system_name: string;
  planet_name: string | null;
  moon_name: string | null;
}

export interface UexSpaceStation {
  id: number;
  id_star_system: number;
  id_planet: number | null;
  id_moon: number | null;
  id_lagrange_point: number | null;
  name: string;
  code: string;
  slug: string;
  type: string | null;
  is_available: number;
  is_visible: number;
  date_added: string;
  date_modified: string;
  star_system_name: string;
  planet_name: string | null;
  moon_name: string | null;
}

export interface UexVehicle {
  id: number;
  id_manufacturer: number;
  name: string;
  name_full: string;
  slug: string;
  uuid: string | null;
  scu: number;
  crew: number;
  mass: number | null;
  length: number | null;
  width: number | null;
  height: number | null;
  is_spaceship: number;
  is_ground_vehicle: number;
  is_available: number;
  is_visible: number;
  date_added: string;
  date_modified: string;
  manufacturer_name: string;
  manufacturer_code: string;
}

export interface UexVehiclePrice {
  id: number;
  id_vehicle: number;
  id_terminal: number;
  price_buy: number;
  price_rent: number | null;
  date_modified: string;
  vehicle_name: string;
  vehicle_slug: string;
  terminal_name: string;
  terminal_slug: string;
  location_name: string;
}

export interface UexRefinery {
  id: number;
  id_terminal: number;
  name: string;
  code: string;
  slug: string;
  is_available: number;
  is_visible: number;
  date_added: string;
  date_modified: string;
  terminal_name: string;
  location_name: string;
}

export interface UexRefineryMethod {
  id: number;
  name: string;
  code: string;
  slug: string;
  cost_percentage: number;
  speed_percentage: number;
  yield_percentage: number;
  is_available: number;
  is_visible: number;
}

export interface UexStarSystem {
  id: number;
  name: string;
  code: string;
  slug: string;
  is_available: number;
  is_visible: number;
  date_added: string;
  date_modified: string;
}
