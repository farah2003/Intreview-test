import { expect, test } from "vitest";
import { reverseSentence } from "./reverse";

test("reverses words in the open education sentence", () => {
  const input =
    "Open education provides free, unrestricted access to learning resources";
  const expected =
    "resources learning to access unrestricted free, provides education Open";

  expect(reverseSentence(input)).toBe(expected);
});
