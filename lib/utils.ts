import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const LOADING_MESSAGES = [
  "Assembling your purr-sonalized onboarding...",
  "The office cats are organizing your first day...",
  "Fetching your team, tools, and treats...",
  "Herding the onboarding kittens into place...",
  "Unrolling the welcome yarn...",
];
