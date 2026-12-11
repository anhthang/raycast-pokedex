/// <reference types="@raycast/api">

/* 🚧 🚧 🚧
 * This file is auto-generated from the extension's manifest.
 * Do not modify manually. Instead, update the `package.json` file.
 * 🚧 🚧 🚧 */

/* eslint-disable @typescript-eslint/ban-types */

type ExtensionPreferences = {
  /** Preferred Language - Select your preferred language for Pokémon-related commands. */
  "language": "12" | "4" | "9" | "5" | "6" | "8" | "1" | "3" | "7",
  /** Data Cache Duration - Set the duration for caching Pokémon details. A value of 0 disables caching. */
  "duration": "0" | "1" | "3" | "7" | "14" | "30",
  /** Artwork Style - Choose the preferred artwork style for Pokémon. */
  "artwork": "official" | "bw" | "sv" | "go",
  /** Appearance - Display shiny versions of Pokémon images when available. */
  "shiny": boolean
}

/** Preferences accessible in all the extension's commands */
declare type Preferences = ExtensionPreferences

declare namespace Preferences {
  /** Preferences accessible in the `pokemon` command */
  export type Pokemon = ExtensionPreferences & {}
  /** Preferences accessible in the `regional_pokedex` command */
  export type RegionalPokedex = ExtensionPreferences & {}
  /** Preferences accessible in the `type_chart` command */
  export type TypeChart = ExtensionPreferences & {}
  /** Preferences accessible in the `weakness` command */
  export type Weakness = ExtensionPreferences & {}
  /** Preferences accessible in the `ability` command */
  export type Ability = ExtensionPreferences & {}
  /** Preferences accessible in the `nature` command */
  export type Nature = ExtensionPreferences & {}
  /** Preferences accessible in the `move` command */
  export type Move = ExtensionPreferences & {}
  /** Preferences accessible in the `item` command */
  export type Item = ExtensionPreferences & {}
}

declare namespace Preferences {
  namespace Widgets {
    export type PokemonOfTheDay = ExtensionPreferences & {}
    export type WhosThatPokemon = ExtensionPreferences & {}
  }
}

declare namespace Arguments {
  /** Arguments passed to the `pokemon` command */
  export type Pokemon = {
  /** Pokémon name or number */
  "search": string
}
  /** Arguments passed to the `regional_pokedex` command */
  export type RegionalPokedex = {
  /** Pokémon name or number */
  "search": string
}
  /** Arguments passed to the `type_chart` command */
  export type TypeChart = {
  /** Type name */
  "search": string
}
  /** Arguments passed to the `weakness` command */
  export type Weakness = {
  /** Pokémon name */
  "search": string
}
  /** Arguments passed to the `ability` command */
  export type Ability = {
  /** Ability name */
  "search": string
}
  /** Arguments passed to the `nature` command */
  export type Nature = {
  /** Nature name */
  "search": string
}
  /** Arguments passed to the `move` command */
  export type Move = {
  /** Move name */
  "search": string
}
  /** Arguments passed to the `item` command */
  export type Item = {
  /** Item name */
  "search": string
}
}

