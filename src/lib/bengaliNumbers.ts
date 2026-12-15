const BENGALI_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

/**
 * Converts ASCII digits (0-9) in a string or number to Bengali numerals (০-৯).
 */
export function toBengaliDigits(value: string | number): string {
  return String(value).replace(/\d/g, (digit) => BENGALI_DIGITS[Number(digit)] ?? digit);
}

/**
 * Converts Bengali numerals (০-৯) in a string back to ASCII digits (0-9)
 * for tel:, wa.me/, and passcode comparisons.
 */
export function toAsciiDigits(value: string): string {
  return value.replace(/[০-৯]/g, (char) => {
    const idx = BENGALI_DIGITS.indexOf(char);
    return idx >= 0 ? String(idx) : char;
  });
}
