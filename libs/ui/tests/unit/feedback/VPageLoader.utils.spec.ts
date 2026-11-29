import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  isPageLoaderHandover,
  pageLoaderEntered,
  pageLoaderLeft,
  resetPageLoaderPresence,
} from "../../../src/components/feedback/VPageLoader.utils";

describe("VPageLoader presence", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    resetPageLoaderPresence();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("is not a hand-over when no loader was ever visible", () => {
    expect(isPageLoaderHandover()).toBe(false);
  });

  it("is a hand-over while a loader is visible", () => {
    pageLoaderEntered();
    vi.advanceTimersByTime(10_000);

    expect(isPageLoaderHandover()).toBe(true);
  });

  it("stays a hand-over for 200ms after the last loader left", () => {
    pageLoaderEntered();
    pageLoaderLeft();
    vi.advanceTimersByTime(199);
    expect(isPageLoaderHandover()).toBe(true);

    vi.advanceTimersByTime(1);
    expect(isPageLoaderHandover()).toBe(false);
  });

  it("counts loaders, so one leaving among two is still a hand-over", () => {
    pageLoaderEntered();
    pageLoaderEntered();
    pageLoaderLeft();
    vi.advanceTimersByTime(5_000);

    expect(isPageLoaderHandover()).toBe(true);
  });
});
