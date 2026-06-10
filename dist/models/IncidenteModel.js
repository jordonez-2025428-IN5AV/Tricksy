export class IncidenteModel {
    constructor() {
        this.incidentes = [];
    }
    crearIncidente(data) {
        const nuevo = {
            id: crypto.randomUUID(),
            reportadoPor: data.reportadoPor,
            prioridad: data.prioridad,
            estado: data.estado,
            fechaCreacion: new Date()
        };
        this.incidentes.push(nuevo);
        return nuevo;
    }
    listar() {
        return this.incidentes;
    }
}
//# sourceMappingURL=IncidenteModel.js.map