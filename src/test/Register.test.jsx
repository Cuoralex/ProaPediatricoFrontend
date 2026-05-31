import { describe, test, expect, beforeEach, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";

import Register from "../pages/Register";



const mockNavigate = vi.hoisted(() => vi.fn());

const mockPost = vi.hoisted(() => vi.fn());

vi.mock("../services/api", () => ({
  default: {
    post: mockPost
  }
}));

const mockToast = vi.hoisted(() => vi.fn());

vi.mock("../hooks/useToast", () => ({
  toast: mockToast
}));

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");

  return {
    ...actual,
    useNavigate: () => mockNavigate
  };
});


const renderRegister = () =>
  render(
    <MemoryRouter>
      <Register />
    </MemoryRouter>
  );

const llenarFormularioBasico = async (user) => {
  await user.type(
    screen.getByLabelText(/nombre completo/i),
    "Juan Perez"
  );

  await user.type(
    screen.getByLabelText(/correo institucional/i),
    "juan@hospital.com"
  );

  await user.type(
    screen.getByLabelText(/^contraseña$/i),
    "12345678"
  );

  await user.type(
    screen.getByLabelText(/confirmar contraseña/i),
    "12345678"
  );
};

describe("Register", () => {

  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("renderiza formulario correctamente", () => {

    renderRegister();

    expect(
      screen.getByLabelText(/nombre completo/i)
    ).toBeInTheDocument();

    expect(
      screen.getByLabelText(/correo institucional/i)
    ).toBeInTheDocument();

    expect(
      screen.getByLabelText(/^contraseña$/i)
    ).toBeInTheDocument();

    expect(
      screen.getByLabelText(/confirmar contraseña/i)
    ).toBeInTheDocument();

    // expect(toast).toHaveBeenCalled();

  });

  test("rechaza contraseñas diferentes", async () => {

    const user = userEvent.setup();

    renderRegister();

    await user.type(
      screen.getByLabelText(/nombre completo/i),
      "Juan Perez"
    );

    await user.type(
      screen.getByLabelText(/correo institucional/i),
      "juan@hospital.com"
    );

    await user.type(
      screen.getByLabelText(/^contraseña$/i),
      "12345678"
    );

    await user.type(
      screen.getByLabelText(/confirmar contraseña/i),
      "87654321"
    );

    await user.click(
      screen.getByRole("button", {
        name: /solicitar acceso/i
      })
    );

    // await waitFor(() => {
    //   expect(mockToast).toHaveBeenCalled();
    // });

    // expect(mockToast).toHaveBeenCalled();

    expect(mockPost).not.toHaveBeenCalled();

  });

  test("rechaza contraseña menor a 8 caracteres", async () => {

    const user = userEvent.setup();

    renderRegister();

    await user.type(
      screen.getByLabelText(/nombre completo/i),
      "Juan Perez"
    );

    await user.type(
      screen.getByLabelText(/correo institucional/i),
      "juan@hospital.com"
    );

    await user.type(
      screen.getByLabelText(/^contraseña$/i),
      "123"
    );

    await user.type(
      screen.getByLabelText(/confirmar contraseña/i),
      "123"
    );

    await user.click(
      screen.getByRole("button", {
        name: /solicitar acceso/i
      })
    );

    await waitFor(() => {
      expect(mockToast).toHaveBeenCalled();
    });

    expect(mockToast).toHaveBeenCalled();

    expect(mockPost).not.toHaveBeenCalled();

  });

  test("requiere aceptar términos", async () => {

    const user = userEvent.setup();

    renderRegister();

    await llenarFormularioBasico(user);

    await user.click(
      screen.getByRole("button", {
        name: /solicitar acceso/i
      })
    );

    await waitFor(() => {
      expect(mockToast).toHaveBeenCalled();
    });

    expect(mockToast).toHaveBeenCalled();

    expect(mockPost).not.toHaveBeenCalled();

  });

  test("requiere seleccionar servicio", async () => {

    const user = userEvent.setup();

    renderRegister();

    await llenarFormularioBasico(user);

    const checkbox =
      screen.getByRole("checkbox");

    await user.click(checkbox);

    await user.click(
      screen.getByRole("button", {
        name: /solicitar acceso/i
      })
    );

    await waitFor(() => {
      expect(mockToast).toHaveBeenCalled();
    });

    expect(mockToast).toHaveBeenCalled();

    expect(mockPost).not.toHaveBeenCalled();

  });

  test("registro exitoso", async () => {

    const user = userEvent.setup();

    mockPost.mockResolvedValue({
      data: {
        id: 1
      }
    });

    renderRegister();

    await llenarFormularioBasico(user);

    const combos =
      screen.getAllByRole("combobox");

    await user.click(combos[0]);

    await user.click(
      await screen.findByRole(
        "option",
        {
          name: /infectólogo/i
        }
      )
    );

    await user.click(combos[1]);

    await user.click(
      await screen.findByRole(
        "option",
        {
          name: /uci pediátrica/i
        }
      )
    );

    await user.click(
      screen.getByRole("checkbox")
    );

    const boton = screen.getByRole(
      "button",
      {
        name: /solicitar acceso/i
      }
    );

    expect(boton).toBeInTheDocument();

    await user.click(boton);

    await waitFor(() => {
      expect(mockToast).toHaveBeenCalled();
    });

    await waitFor(() => {

      expect(mockPost)
        .toHaveBeenCalledTimes(1);

    });

    expect(mockNavigate)
      .toHaveBeenCalledWith("/login");

  });

  test("maneja error del backend", async () => {

    const user = userEvent.setup();

    mockPost.mockRejectedValue({
      response: {
        data: "Correo ya registrado"
      }
    });

    renderRegister();

    await llenarFormularioBasico(user);

    const combos =
      screen.getAllByRole("combobox");

    await user.click(combos[0]);

    await user.click(
      await screen.findByRole(
        "option",
        {
          name: /infectólogo/i
        }
      )
    );

    await user.click(combos[1]);

    await user.click(
      await screen.findByRole(
        "option",
        {
          name: /uci pediátrica/i
        }
      )
    );

    await user.click(
      screen.getByRole("checkbox")
    );

    await user.click(
      screen.getByRole("button", {
        name: /solicitar acceso/i
      })
    );

    await waitFor(() => {
      expect(mockToast).toHaveBeenCalled();
    });

    await waitFor(() => {

      expect(mockPost)
        .toHaveBeenCalled();

    });

    expect(mockToast)
      .toHaveBeenCalled();

  });

});