import type { Incidente } from "../types/Incidente.js";

export class IncidenteModel{
    private incidentes: Incidente[] = [];

    crearIncidente(data: Omit<Incidente, "id" | "fechaCreacion">){
        const nuevo: Incidente = {
            id: crypto.randomUUID(),
            reportadoPor: data.reportadoPor,
            prioridad: data.prioridad,
            estado: data.estado,
            fechaCreacion: new Date()
        }
            this.incidentes.push(nuevo);
            return nuevo;
    }

    listar(): Incidente[]{
        return this.incidentes;
    }
}