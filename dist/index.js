import { IncidenteModel } from "./models/IncidenteModel.js";
const sistema = new IncidenteModel();
const inc1 = sistema.crearIncidente({
    reportadoPor: "Jeremy Juarez",
    prioridad: "ALTA",
    estado: "ABIERTO"
});
console.log("Incidente Creado: ", inc1);
console.log("Lista: ", sistema.listar());
//# sourceMappingURL=index.js.map