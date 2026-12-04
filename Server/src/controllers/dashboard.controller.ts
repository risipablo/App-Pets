import { Request, Response } from "express";
import { Types } from "mongoose";
import petModel from "../models/pet.model";
import gastoModel from "../models/expense.model";
import eventoModel from "../models/evento.model";
import enfermedadModel from "../models/enfermedad.model";
import historialModel from "../models/historial.model";
import { IUser } from "../types/user.type";

interface IUserRequest extends Request {
    user?: IUser & { _id: Types.ObjectId };
}

export const getDashboardData = async (req: IUserRequest, res: Response) => {
    const userId = req.user?._id;
    if (!userId) return res.status(401).json({ error: "Not authorized" });

    const { filtro = 'mes_actual', petId } = req.query;

    try {
        const hoy = new Date();
        let fechaInicioGastos = new Date();
        let fechaFinGastos = new Date();

        // Configurar fechas según el filtro
        if (filtro === 'mes_actual') {
            fechaInicioGastos = new Date(hoy.getFullYear(), hoy.getMonth(), 1);
            fechaFinGastos = new Date(hoy.getFullYear(), hoy.getMonth() + 1, 0);
        } else if (filtro === 'general') {
            fechaInicioGastos = new Date(0); // Desde el principio de los tiempos
            fechaFinGastos = hoy;
        } else if (typeof filtro === 'string' && filtro.startsWith('mes_')) {
            // Formato esperado: mes_YYYY_MM
            const [_, anio, mes] = filtro.split('_');
            fechaInicioGastos = new Date(Number(anio), Number(mes) - 1, 1);
            fechaFinGastos = new Date(Number(anio), Number(mes), 0);
        }

        const filterMascotas: any = { userId };
        if (petId) filterMascotas._id = petId;

        const filterGastos: any = { userId, fecha: { $gte: fechaInicioGastos, $lte: fechaFinGastos } };
        if (petId) filterGastos.petId = petId;

        const enSieteDias = new Date();
        enSieteDias.setDate(hoy.getDate() + 7);
        
        const filterEventosProx: any = { userId, fechaInicio: { $gte: hoy, $lte: enSieteDias } };
        if (petId) filterEventosProx.petId = petId;

        const filterEnfermedades: any = { userId, estado: { $in: ["activa", "en_tratamiento"] } };
        if (petId) filterEnfermedades.petId = petId;

        // Consultas paralelas
        const [
            pets,
            gastos,
            eventosProximos,
            enfermedadesActivas,
            historialesRecientes,
            ultimosEventos,
            ultimosGastos
        ] = await Promise.all([
            petModel.find(filterMascotas),
            gastoModel.find(filterGastos).select('petId monto'),
            eventoModel.find(filterEventosProx).sort({ fechaInicio: 1 }).populate("petId", "name"),
            enfermedadModel.find(filterEnfermedades).populate("petId", "name"),
            historialModel.find({ userId, ...(typeof petId === 'string' && petId ? { petId } : {}) }).sort({ fecha: -1 }).limit(10),
            eventoModel.find({ userId, ...(typeof petId === 'string' && petId ? { petId } : {}) }).sort({ createdAt: -1 }).limit(3).populate("petId", "name"),
            gastoModel.find({ userId, ...(typeof petId === 'string' && petId ? { petId } : {}) }).sort({ createdAt: -1 }).limit(3).populate("petId", "name")
        ]);

        const totalGastosPeriodo = gastos.reduce((acc, curr) => acc + (curr.monto || 0), 0);

        // Mapeo de datos por mascota (enriquecido)
        const dataPorMascota = pets.map(pet => {
            const petIdStr = pet._id.toString();
            
            const gastosPet = gastos.filter(g => g.petId.toString() === petIdStr);
            const totalGastosPet = gastosPet.reduce((acc, curr) => acc + (curr.monto || 0), 0);
            
            const eventosPet = eventosProximos.filter(e => (e.petId as any)._id.toString() === petIdStr);
            const enfermedadesPet = enfermedadesActivas.filter(e => (e.petId as any)._id.toString() === petIdStr);
            const historialPet = historialesRecientes.filter(h => h.petId.toString() === petIdStr).slice(0, 3);

            return {
                pet: {
                    _id: pet._id,
                    name: pet.name,
                    type: pet.type,
                    avatarUrl: pet.avatarUrl,
                    age: pet.age
                },
                gastoPeriodo: totalGastosPet,
                eventosProximos: eventosPet,
                enfermedadesActivas: enfermedadesPet,
                historialReciente: historialPet
            };
        });

        // Timeline
        const timeline = [
            ...ultimosEventos.map(e => ({
                tipo: 'evento', titulo: `Evento: ${e.titulo}`,
                fecha: e.createdAt, petName: (e.petId as any)?.name || 'Mascota'
            })),
            ...ultimosGastos.map(g => ({
                tipo: 'gasto', titulo: `Gasto: $${g.monto} en ${g.categoria}`,
                fecha: g.createdAt, petName: (g.petId as any)?.name || 'Mascota'
            }))
        ].sort((a, b) => new Date(b.fecha!).getTime() - new Date(a.fecha!).getTime()).slice(0, 5);

        return res.json({
            global: {
                totalGastosPeriodo,
                eventosProximosCount: eventosProximos.length,
                enfermedadesActivasCount: enfermedadesActivas.length,
                archivosCount: 0
            },
            porMascota: dataPorMascota,
            proximosEventos: eventosProximos, // Nueva lista global de eventos
            timeline
        });

    } catch (err: any) {
        console.error("Error dashboard:", err);
        return res.status(500).json({ error: "Internal server error", details: err.message });
    }
};