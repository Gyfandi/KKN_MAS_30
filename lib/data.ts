// lib/data.ts
// Re-export from canonical data sources for backward compatibility.
// All data lives in /data/*.ts files.

export type { TeamMember } from "@/data/team";
export { team as TEAM_MEMBERS } from "@/data/team";

export type { ProgramKerja } from "@/data/programs";
export { programs as PROGRAM_KERJA } from "@/data/programs";

export type { MapLocation } from "@/data/location";
export { location as KKN_LOCATION, mapLocations as MAP_LOCATIONS } from "@/data/location";

export { site as KKN_INFO } from "@/data/site";
