import type { Prioridad } from "./Prioridad.js";
import type { EstadoIncidente } from "./EstadoIncidente.js";
export interface Incidente {
    readonly id: string;
    reportadoPor: string;
    prioridad: Prioridad;
    estado: EstadoIncidente;
    fechaCreacion: Date;
}
//# sourceMappingURL=Incidente.d.ts.map