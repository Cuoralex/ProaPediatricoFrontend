import { test, expect } from "vitest";

import {
  render,
  screen
} from "@testing-library/react";

import ClinicalRound
  from "../pages/ClinicalRound";

test(

  "renderiza ronda clínica",

  () => {

    render(
      <ClinicalRound />
    );

    expect(

      screen.getByText(
        "Ronda Clínica"
      )

    ).toBeInTheDocument();

  }

);