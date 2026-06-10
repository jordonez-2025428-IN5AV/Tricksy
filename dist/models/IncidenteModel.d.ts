import type { Incidente } from "../types/Incidente.js";
export declare class IncidenteModel {
    private incidentes;
    crearIncidente(data: Omit<Incidente, "id" | "fechaCreacion">): Incidente;
    listar(): Incidente[];
}
//# sourceMappingURL=IncidenteModel.d.ts.map