import { describe, expect, it } from "vitest";
import { domingoDePascua, festivosDeColombia } from "../festivos";
import { clasificarNoche, cotizar, formatearCOP } from "../tarifas";
import { mensajeReserva } from "../whatsapp";
import { grillaMes, sumarDias } from "../fechas";
import { TARIFAS } from "@/content/tarifas";
import type { ConfigTarifas } from "@/types";

describe("festivos de Colombia", () => {
  it("calcula el Domingo de Pascua", () => {
    expect(domingoDePascua(2025)).toBe("2025-04-20");
    expect(domingoDePascua(2026)).toBe("2026-04-05");
    expect(domingoDePascua(2027)).toBe("2027-03-28");
  });

  it("genera los 18 festivos de 2026 con traslados a lunes", () => {
    const fechas = festivosDeColombia(2026).map((f) => f.fecha);
    expect(fechas).toEqual([
      "2026-01-01",
      "2026-01-12",
      "2026-03-23",
      "2026-04-02",
      "2026-04-03",
      "2026-05-01",
      "2026-05-18",
      "2026-06-08",
      "2026-06-15",
      "2026-06-29",
      "2026-07-20",
      "2026-08-07",
      "2026-08-17",
      "2026-10-12",
      "2026-11-02",
      "2026-11-16",
      "2026-12-08",
      "2026-12-25",
    ]);
  });
});

describe("clasificación de noches", () => {
  it("Alta Especial en Nochebuena y fin de año", () => {
    expect(clasificarNoche("2026-12-24").temporada).toBe("AE");
    expect(clasificarNoche("2026-12-31").temporada).toBe("AE");
  });

  it("Alta en todas las noches de un puente festivo", () => {
    // Puente del 12 de octubre de 2026 (lunes festivo)
    expect(clasificarNoche("2026-10-09").temporada).toBe("A"); // viernes
    expect(clasificarNoche("2026-10-10").temporada).toBe("A"); // sábado
    expect(clasificarNoche("2026-10-11").temporada).toBe("A"); // domingo
    expect(clasificarNoche("2026-10-12").temporada).toBe("B"); // lunes: al otro día se trabaja
  });

  it("Alta en Semana Santa", () => {
    expect(clasificarNoche("2026-04-01").temporada).toBe("A"); // miércoles antes de Jueves Santo
    expect(clasificarNoche("2026-04-04").temporada).toBe("A"); // sábado santo
  });

  it("Alta los fines de semana del mes de las madres y de amor y amistad", () => {
    expect(clasificarNoche("2026-05-08")).toEqual({ temporada: "A", motivo: "Mes de las madres" });
    expect(clasificarNoche("2026-09-19").temporada).toBe("A");
    expect(clasificarNoche("2026-05-06").temporada).toBe("B");
  });

  it("Media los viernes y sábados normales; Baja entre semana", () => {
    expect(clasificarNoche("2026-12-11").temporada).toBe("M");
    expect(clasificarNoche("2026-12-12").temporada).toBe("M");
    expect(clasificarNoche("2026-12-09").temporada).toBe("B");
  });

  it("respeta noches puntuales configuradas (fiestas del municipio)", () => {
    const config: ConfigTarifas = {
      ...TARIFAS,
      nochesAltaEspecialPuntuales: [{ fecha: "2026-08-04", motivo: "Fiestas de Yaguará" }],
    };
    expect(clasificarNoche("2026-08-04", config)).toEqual({ temporada: "AE", motivo: "Fiestas de Yaguará" });
    expect(clasificarNoche("2026-08-04").temporada).toBe("B");
  });
});

describe("cotización", () => {
  it("suma el precio de cada noche", () => {
    const c = cotizar("2026-12-11", "2026-12-13");
    expect(c.noches).toHaveLength(2);
    expect(c.total).toBe(1_000_000);
  });

  it("mezcla temporadas y agrupa el resumen", () => {
    // 23 (miércoles, Baja) · 24 (Nochebuena, AE) · 25 (viernes festivo → puente, Alta)
    const c = cotizar("2026-12-23", "2026-12-26");
    expect(c.resumen).toEqual([
      { temporada: "AE", noches: 1, subtotal: 750_000 },
      { temporada: "A", noches: 1, subtotal: 600_000 },
      { temporada: "B", noches: 1, subtotal: 500_000 },
    ]);
    expect(c.total).toBe(1_850_000);
  });

  it("rechaza rangos inválidos", () => {
    expect(() => cotizar("2026-12-11", "2026-12-11")).toThrow(RangeError);
  });

  it("formatea pesos colombianos", () => {
    expect(formatearCOP(750000)).toBe("$750.000");
  });

  it("arma el mensaje de WhatsApp con el desglose", () => {
    const msg = mensajeReserva({ cotizacion: cotizar("2026-12-11", "2026-12-13"), huespedes: 6, mascotas: 1 });
    expect(msg).toContain("2 noches");
    expect(msg).toContain("Huéspedes: 6");
    expect(msg).toContain("Media: 2 × $500.000 = $1.000.000");
    expect(msg).toContain("Total estimado: $1.000.000");
  });
});

describe("utilidades de fecha", () => {
  it("la grilla del mes empieza en lunes y tiene semanas completas", () => {
    const g = grillaMes(2026, 12); // 1 dic 2026 es martes
    expect(g[0]).toBeNull();
    expect(g[1]).toBe("2026-12-01");
    expect(g.length % 7).toBe(0);
  });
  it("suma días cruzando de año", () => {
    expect(sumarDias("2026-12-31", 1)).toBe("2027-01-01");
  });
});
