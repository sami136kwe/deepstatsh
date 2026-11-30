export type TtsLanguage = "fr" | "en";

/**
 * The one and only voice of the app: a natural male Microsoft Edge neural voice.
 * The "Multilingual" voices speak English and French from the same voice.
 */
export const VOICE = "en-US-AndrewMultilingualNeural";

/** Used only when the main voice does not answer, so reading never stops. */
export const FALLBACK_VOICE = "en-US-GuyNeural";
