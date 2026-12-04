// Resources
import { createInterface } from "node:readline/promises";
import type { ProgramOption, Possible, Account } from "./types";

/** Node.js's pipeline for reading the console details. */
const input = createInterface({
  input: process.stdin,
  output: process.stdout,
});

/** Options that are accepted by the program. */
export const VALID_OPTIONS = [
  "register",
  "login",
  "quit",
] as const satisfies string[];

/** An array of registered accounts. */
const REGISTERED_ACCOUNTS: Account[] = [];

/**
 * Helper function for exiting the program.
 *
 * @param reason An optional reason for exiting the program.
 */
const exit = (reason?: string): void => {
  console.log(reason ?? "Goodbye!");
  input.close();
};

/**
 * Registers a new account into the provided accounts array.
 * 
 * @param accounts The accounts array.
 */
const register = async (accounts: Account[]): Promise<void> => {
  const username = await ask("What username would you like to set?");

    /* Ensure the username is at least 1 character in length. */
    if (username.length < 1) {
      exit("Username length must be greater than 1 character.");
      return;
    }

    /* Ensure the username is unique. */
    if (accounts.find((account) => account.username === username)) {
      exit("An account with that username already exists.");
      return;
    }

    const password = await ask(
      "What password would you like to use for the account?",
    );

    /* Ensure the password meets the proper requirements. */
    const invalidPassword = isValidPassword(password);
    if (invalidPassword) {
      exit(invalidPassword);
      return;
    }

    /* Push the new account to the registered accounts array. */
    accounts.push({
      username,
      password,
    });

    console.log(
      `Successfully created a new account under the name of '${username}'.`,
    );
    void main();
};

/**
 * Logs into an existing accounts based on the provided accounts array.
 * 
 * @param accounts The accounts array.
 */
const login = async (accounts: Account[]): Promise<void> => {
  const username = await ask("Username:");

    /* Ensure the username exists. */
    if (!accounts.some((account) => account.username === username)) {
      exit("No account with the provided username exists.");
      return;
    }

    const password = await ask("Password:");

    /* Ensure the full account structure exists in the array. */
    if (
      !accounts.find(
        (account) =>
          account.username === username && account.password === password,
      )
    ) {
      exit("Invalid credentials.");
      return;
    }

    exit(
      `Successfully authenticated into account under the name of '${username}'.`,
    );
};

/**
 * Validates the provided password.
 *
 * @param password The password.
 *
 * @returns A string with the reason for failure if the password is invalid.
 */
const isValidPassword = (password: string): Possible<string> =>
  password.length < 8
    ? "Password too short (must be at least 8 characters long)."
    : undefined;

/** A set of functions bound to their specific inputs. */
const OPTION_LOGICS = {
  /** Registration Function */
  register: async () => {
    await register(REGISTERED_ACCOUNTS);
  },
  /** Login Function */
  login: async () => {
    await login(REGISTERED_ACCOUNTS);
  },
  /** Quit Function */
  quit: exit,
} satisfies Record<ProgramOption, () => void | Promise<void>>;

/**
 * Helper function for automatically appending line breaks after the question message.
 *
 * @param question The question to ask.
 *
 * @returns The answer to the question.
 */
const ask = async (question: string): Promise<string> =>
  await input.question(`${question}\n`);

/** The main entry point of the application. */
const main = async () => {
  try {
    /* The currently selected option by the user. */
    let currentOption: Possible<ProgramOption> = undefined;

    /* Repeat asking the base question until the user enters a valid option. */
    do {
      const answer = (await ask(
        "What option would you like to select? (register, login, quit)",
      )) as ProgramOption;
      if (VALID_OPTIONS.includes(answer)) {
        currentOption = answer;
        continue;
      }

      console.log("Invalid option, please try again.");
    } while (
      currentOption === undefined ||
      !VALID_OPTIONS.includes(currentOption)
    );

    /* If for some reason the current option remains 'undefined' (TypeScript complaining), throw an error. */
    if (currentOption === undefined) {
      throw new Error(
        "Somehow current option is still 'undefined'. Try restarting the program.",
      );
    }

    /* Invoke the logic for the selected option. */
    void OPTION_LOGICS[currentOption]();
  } catch (error) {
    /* Handle errors respectively. */
    if (error instanceof Error) {
      console.log(error.message);
      input.close();
    } else {
      console.log("Unexpected error occurred. Try restarting the program.");
      input.close();
    }
  }
};

void main();
