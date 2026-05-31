import "@testing-library/jest-dom";
import { vi } from "vitest";

Object.defineProperty(
  HTMLElement.prototype,
  "hasPointerCapture",
  {
    configurable: true,
    value: () => false
  }
);

Object.defineProperty(
  HTMLElement.prototype,
  "setPointerCapture",
  {
    configurable: true,
    value: () => {}
  }
);

Object.defineProperty(
  HTMLElement.prototype,
  "releasePointerCapture",
  {
    configurable: true,
    value: () => {}
  }
);

Object.defineProperty(
  HTMLElement.prototype,
  "scrollIntoView",
  {
    configurable: true,
    writable: true,
    value: vi.fn()
  }
);