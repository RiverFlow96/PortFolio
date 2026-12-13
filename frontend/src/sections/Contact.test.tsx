import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { LanguageProvider } from "../i18n/Language";
import { Contact } from "./Contact";

vi.mock("../data/usePortfolio", () => ({
  useContactConfig: () => ({
    email: "contact@example.com",
    subject: "Portfolio message",
    successMessage: "Mensaje enviado correctamente.",
    errorMessage: "No se pudo enviar el mensaje.",
  }),
  useSocial: () => [],
}));

function fillContactForm() {
  fireEvent.change(screen.getByLabelText("Tu nombre"), {
    target: { value: "Ana Rivera" },
  });
  fireEvent.change(screen.getByLabelText("Tu correo electrónico"), {
    target: { value: "ana@example.com" },
  });
  fireEvent.change(screen.getByLabelText("Tu mensaje"), {
    target: { value: "Quisiera conversar sobre un proyecto." },
  });
}

describe("Contact form", () => {
  afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

  beforeEach(() => {
    localStorage.setItem("riverflow-language", "es");
    vi.stubGlobal("fetch", vi.fn());
  });

  it("validates required fields without sending a request", () => {
    render(<LanguageProvider><Contact /></LanguageProvider>);
    fireEvent.click(screen.getByRole("button", { name: "Enviar mensaje" }));

    expect(screen.getByText("El nombre es requerido")).toBeTruthy();
    expect(screen.getByText("El email es requerido")).toBeTruthy();
    expect(screen.getByText("El mensaje es requerido")).toBeTruthy();
    expect(fetch).not.toHaveBeenCalled();
  });

  it("sends valid content and shows the success state", async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      json: async () => ({ success: true }),
    } as Response);
    render(<LanguageProvider><Contact /></LanguageProvider>);
    fillContactForm();
    fireEvent.click(screen.getByRole("button", { name: "Enviar mensaje" }));

    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Mensaje enviado correctamente." })).toBeTruthy(),
    );
    expect(fetch).toHaveBeenCalledWith(
      "/api/contact",
      expect.objectContaining({ method: "POST" }),
    );
    expect((screen.getByLabelText("Tu nombre") as HTMLInputElement).value).toBe("");
  });

  it("shows an error and keeps the entered message when delivery fails", async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: false,
      json: async () => ({ success: "false" }),
    } as Response);
    render(<LanguageProvider><Contact /></LanguageProvider>);
    fillContactForm();
    fireEvent.click(screen.getByRole("button", { name: "Enviar mensaje" }));

    await waitFor(() =>
      expect(screen.getByRole("button", { name: "No se pudo enviar el mensaje." })).toBeTruthy(),
    );
    expect((screen.getByLabelText("Tu mensaje") as HTMLTextAreaElement).value).toBe("Quisiera conversar sobre un proyecto.");
  });
  it("handles unavailable delivery and offers an email fallback", async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      json: async () => ({ success: false }),
    } as Response);
    render(<LanguageProvider><Contact /></LanguageProvider>);
    fillContactForm();
    fireEvent.click(screen.getByRole("button", { name: "Enviar mensaje" }));
    await waitFor(() => expect(screen.getByRole("alert").textContent).toContain("Tu mensaje sigue aquí"));
    expect(screen.queryByRole("button", { name: "Mensaje enviado correctamente." })).toBeNull();
    expect((screen.getByLabelText("Tu mensaje") as HTMLTextAreaElement).value).toBe("Quisiera conversar sobre un proyecto.");
    const fallback = screen.getByRole("link", { name: "Enviar desde mi aplicación de correo" });
    expect(fallback.getAttribute("href")).toContain("mailto:contact@example.com?");
    expect(decodeURIComponent(fallback.getAttribute("href") || "")).toContain("Quisiera conversar sobre un proyecto.");
  });

  it("rejects a string success value", async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      json: async () => ({ success: "true" }),
    } as Response);
    render(<LanguageProvider><Contact /></LanguageProvider>);
    fillContactForm();
    fireEvent.click(screen.getByRole("button", { name: "Enviar mensaje" }));
    await waitFor(() => expect(screen.getByRole("alert").textContent).toContain("Tu mensaje sigue aquí"));
    expect(screen.queryByRole("button", { name: "Mensaje enviado correctamente." })).toBeNull();
  });
});
