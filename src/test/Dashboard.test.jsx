import { describe, test, expect, beforeEach, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import Dashboard from "../pages/Dashboard";
import axios from "axios";

vi.mock("axios");

describe("Dashboard", () => {

  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("renderiza el dashboard y carga indicadores", async () => {

    axios.get.mockResolvedValue({
      data: {
        monthlyData: [
          {
            month: "2026-05",
            adequate: 90.7,
            inadequate: 9.3
          }
        ],

        serviceBreakdown: [
          {
            service: "UCI 01",
            total: 15,
            adequate: 12,
            inadequate: 3,
            interventions: 5
          },
          {
            service: "PISO 5",
            total: 20,
            adequate: 18,
            inadequate: 2,
            interventions: 4
          }
        ],

        interventionTrend: [
          {
            month: "Actual",
            suspender: 80,
            escalar: 39,
            desescalar: 37,
            ram: 0
          }
        ],

        alerts: [
          {
            patient: "JUAN PEREZ",
            message: "Uso inadecuado de antibiótico",
            type: "warning"
          }
        ]
      }
    });

    render(<Dashboard />);

    await waitFor(() => {
      expect(axios.get).toHaveBeenCalled();
    });

    expect(
      screen.getByText(/pacientes activos/i)
    ).toBeInTheDocument();

    expect(
      screen.getByText(/uso adecuado/i)
    ).toBeInTheDocument();

    expect(
      screen.getByText(/alertas pendientes/i)
    ).toBeInTheDocument();

    expect(
      screen.getByText(/atb restringidos/i)
    ).toBeInTheDocument();

  });

  test("maneja respuesta vacía", async () => {

    axios.get.mockResolvedValue({
      data: {
        monthlyData: [],
        serviceBreakdown: [],
        interventionTrend: [],
        alerts: []
      }
    });

    render(<Dashboard />);

    await waitFor(() => {
      expect(axios.get).toHaveBeenCalled();
    });

    expect(
      screen.getByText(/pacientes activos/i)
    ).toBeInTheDocument();

  });

  test("muestra alertas recientes", async () => {

    axios.get.mockResolvedValue({
      data: {
        monthlyData: [],
        serviceBreakdown: [],
        interventionTrend: [],
        alerts: [
          {
            patient: "MARIA GOMEZ",
            message: "Requiere revisión",
            type: "critical"
          }
        ]
      }
    });

    render(<Dashboard />);

    await waitFor(() => {

      expect(
        screen.getByText("MARIA GOMEZ")
      ).toBeInTheDocument();

    });

    expect(
      screen.getByText(/requiere revisión/i)
    ).toBeInTheDocument();

  });

  test("calcula estadísticas correctamente", async () => {

    axios.get.mockResolvedValue({
      data: {
        monthlyData: [],
        serviceBreakdown: [
          {
            service: "UCI",
            total: 10,
            adequate: 8,
            inadequate: 2,
            interventions: 3
          },
          {
            service: "PISO",
            total: 20,
            adequate: 18,
            inadequate: 2,
            interventions: 5
          }
        ],
        interventionTrend: [],
        alerts: []
      }
    });

    render(<Dashboard />);

    await waitFor(() => {
      expect(axios.get).toHaveBeenCalled();
    });

    expect(
      screen.getByText("30")
    ).toBeInTheDocument();

  });

  test("maneja error de API", async () => {

    const errorSpy = vi
      .spyOn(console, "error")
      .mockImplementation(() => {});

    axios.get.mockRejectedValue(
      new Error("Error backend")
    );

    render(<Dashboard />);

    await waitFor(() => {

      expect(errorSpy).toHaveBeenCalled();

    });

    errorSpy.mockRestore();

  });

});