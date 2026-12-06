import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

import "vitest-axe/extend-expect";

/**
 * Testing Library only registers this itself when vitest `globals` is on. Without it renders
 * outlive their test and late updates (next/link idle callback) can land after jsdom is torn down.
 */
afterEach(cleanup);
