import { describe, test, expect, beforeEach, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Login from "../pages/Index";
import { MemoryRouter } from "react-router-dom";

const mockPost =
  vi.hoisted(() => vi.fn());

vi.mock(
  "../services/api",
  () => ({
    default: {
      post: mockPost
    }
  })
);

const mockToastSuccess =
  vi.hoisted(() => vi.fn());

const mockToastError =
  vi.hoisted(() => vi.fn());

vi.mock("sonner", () => ({
  toast: {
    success: mockToastSuccess,
    error: mockToastError
  }
}));

const mockLogin = vi.fn();

vi.mock("../hooks/useAuth", () => ({

  useAuth: () => ({

    login: mockLogin,

    user: null,

    isAuthenticated: false

  })

}));

const mockNavigate = vi.fn();

vi.mock("react-router-dom", async () => {

  const actual =
    await vi.importActual(
      "react-router-dom"
    );

  return {

    ...actual,

    useNavigate: () =>
      mockNavigate

  };

});

describe("Login", () => {

  beforeEach(() => {

    vi.clearAllMocks();

    mockNavigate.mockClear();

    mockLogin.mockClear();

  });

  test("renderiza formulario de login", () => {

    render(

  <MemoryRouter>

    <Login />

  </MemoryRouter>

);

    expect(
      screen.getByLabelText(/correo institucional/i)
    ).toBeInTheDocument();

    expect(
      screen.getByLabelText(/contraseña/i)
    ).toBeInTheDocument();

    expect(
      screen.getByRole(
        "button",
        {
          name: /iniciar sesión/i
        }
      )
    ).toBeInTheDocument();

  });

  test("permite escribir correo y contraseña", async () => {

    const user = userEvent.setup();

    render(

  <MemoryRouter>

    <Login />

  </MemoryRouter>

);

    const correo =
      screen.getByLabelText(
        /correo institucional/i
      );

    const password =
      screen.getByLabelText(
        /contraseña/i
      );

    await user.type(
      correo,
      "admin@proa.com"
    );

    await user.type(
      password,
      "12345678"
    );

    expect(correo).toHaveValue(
      "admin@proa.com"
    );

    expect(password).toHaveValue(
      "12345678"
    );

  });

  test("login exitoso", async () => {

    const user = userEvent.setup();

    mockPost.mockResolvedValue({
      data: {
        token: "jwt-token",
        user: {
          id: 1,
          nombre: "Administrador",
          email: "admin@proa.com"
        }
      }
    });

    render(

  <MemoryRouter>

    <Login />

  </MemoryRouter>

);

    await user.type(
      screen.getByLabelText(
        /correo institucional/i
      ),
      "admin@proa.com"
    );

    await user.type(
      screen.getByLabelText(
        /contraseña/i
      ),
      "12345678"
    );

    await user.click(
      screen.getByRole(
        "button",
        {
          name: /iniciar sesión/i
        }
      )
    );

    await waitFor(() => {

      expect(
        mockPost
      ).toHaveBeenCalled();

      expect(
        mockLogin
      ).toHaveBeenCalled();

      expect(
        mockToastSuccess
      ).toHaveBeenCalled();

      expect(
        mockNavigate
      ).toHaveBeenCalledWith(
        "/dashboard"
      );

    });
    });

  test("login incorrecto", async () => {

    const user = userEvent.setup();

    mockPost.mockRejectedValue(
      new Error("Credenciales inválidas")
    );

    const errorSpy =
      vi.spyOn(console, "error")
        .mockImplementation(() => {});

    render(

      <MemoryRouter>

        <Login />

      </MemoryRouter>

    );

    await user.type(
      screen.getByLabelText(
        /correo institucional/i
      ),
      "admin@proa.com"
    );

    await user.type(
      screen.getByLabelText(
        /contraseña/i
      ),
      "12345678"
    );

    await user.click(
      screen.getByRole(
        "button",
        {
          name: /iniciar sesión/i
        }
      )
    );

    await waitFor(() => {

      expect(
        mockPost
      ).toHaveBeenCalledTimes(1);

      expect(
        mockToastError
      ).toHaveBeenCalled();

    });

    expect(
      mockNavigate
    ).not.toHaveBeenCalled();

    errorSpy.mockRestore();

  });

  test("no envía formulario vacío", async () => {

    const user = userEvent.setup();

    render(

      <MemoryRouter>

        <Login />

      </MemoryRouter>

    );

    await user.click(
      screen.getByRole(
        "button",
        {
          name: /iniciar sesión/i
        }
      )
    );

    expect(
      mockPost
    ).not.toHaveBeenCalled();

  });

  test("envía correo correcto al backend", async () => {

    const user = userEvent.setup();

    mockPost.mockResolvedValue({
      data: {
        token: "jwt-token",
        user: {
          id: 1
        }
      }
    });

    render(

      <MemoryRouter>

        <Login />

      </MemoryRouter>

    );

    await user.type(
      screen.getByLabelText(
        /correo institucional/i
      ),
      "farmacia@hospital.com"
    );

    await user.type(
      screen.getByLabelText(
        /contraseña/i
      ),
      "12345678"
    );

    await user.click(
      screen.getByRole(
        "button",
        {
          name: /iniciar sesión/i
        }
      )
    );

    await waitFor(() => {

      expect(
        mockPost
      ).toHaveBeenCalledTimes(1);

    });

    const request =
      mockPost.mock.calls[0];

    expect(
      JSON.stringify(request)
    ).toContain(
      "farmacia@hospital.com"
    );

  });

  test("permite múltiples intentos de login", async () => {

    const user = userEvent.setup();

    mockPost
      .mockRejectedValueOnce(
        new Error("Error")
      )
      .mockResolvedValueOnce({
        data: {
          token: "ok",
          user: {
            id: 1
          }
        }
      });

    render(

      <MemoryRouter>

        <Login />

      </MemoryRouter>

    );

    const correo =
      screen.getByLabelText(
        /correo institucional/i
      );

    const password =
      screen.getByLabelText(
        /contraseña/i
      );

    await user.type(
      correo,
      "admin@proa.com"
    );

    await user.type(
      password,
      "12345678"
    );

    await user.click(
      screen.getByRole(
        "button",
        {
          name: /iniciar sesión/i
        }
      )
    );

    await waitFor(() => {

      expect(
        mockPost
      ).toHaveBeenCalledTimes(1);

    });

    await user.click(
      screen.getByRole(
        "button",
        {
          name: /iniciar sesión/i
        }
      )
    );

    await waitFor(() => {

      expect(
        mockPost
      ).toHaveBeenCalledTimes(2);

    });
  
  });


});