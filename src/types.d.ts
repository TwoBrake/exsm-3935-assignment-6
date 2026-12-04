// Resources
import type { VALID_OPTIONS } from ".";

/** A valid program option. */
export type ProgramOption = (typeof VALID_OPTIONS)[number];

/** Represents a possible 'undefined' value. */
export type Possible<TType> = TType | undefined;

/** Represents a user's account structure. */
export interface Account {
  username: string;
  password: string;
}
