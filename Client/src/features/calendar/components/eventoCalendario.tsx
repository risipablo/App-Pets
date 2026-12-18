import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import { CalendarCheck, ChevronLeft, ChevronRight } from 'lucide-react';
import FullCalendar from '@fullcalendar/react';
import type { DateClickInfo, EventClickInfo } from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/react/daygrid';
import timeGridPlugin from '@fullcalendar/react/timegrid';
import interactionPlugin from '@fullcalendar/react/interaction';

import '@fullcalendar/react/skeleton.css';
import '@fullcalendar/react/themes/classic/theme.css';
import '@fullcalendar/react/themes/classic/palette.css';
import '../style/calendario.css';

import { useEventoContext } from '../context/EventoContext';
import { CATEGORIAS, CATEGORIA_LABEL, COLORES, CONTRASTE } from './evento.constants';
import type { EventoCategoria, IEvento } from '../types/evento.type';

const MOBILE_QUERY = '(max-width: 640px)';

const useIsMobile = () => {
    const [isMobile, setIsMobile] = useState(() => window.matchMedia(MOBILE_QUERY).matches);
    useEffect(() => {
        const mql = window.matchMedia(MOBILE_QUERY);
        const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
        mql.addEventListener('change', onChange);
        return () => mql.removeEventListener('change', onChange);
    }, []);
    return isMobile;
};

interface Props {
    filtroCategoria: EventoCategoria | '';
    onFiltroChange: (c: EventoCategoria | '') => void;
    onEditEvento: (evento: IEvento) => void;
    onDateClick: (dateStr: string) => void;
    dateClickable?: boolean;
}

export const EventoCalendario = ({
    filtroCategoria,
    onFiltroChange,
    onEditEvento,
    onDateClick,
    dateClickable = true,
}: Props) => {
    const { eventos } = useEventoContext();
    const isMobile = useIsMobile();

    const eventosFiltrados = filtroCategoria
        ? eventos.filter((e) => e.categoria === filtroCategoria)
        : eventos;

    const calendarEvents = eventosFiltrados.flatMap((e) => {
        const color = e.completado ? '#9ca3af' : COLORES[e.categoria];
        const contrastColor = e.completado ? '#ffffff' : CONTRASTE[e.categoria];

        const base = {
            id: e._id,
            title: e.completado
                ? `✓ ${e.titulo} (Finalizado)`
                : e.fechaFin
                ? `${e.titulo} (hasta ${new Date(e.fechaFin).toLocaleDateString('es-AR')})`
                : e.titulo,
            start: new Date(e.fechaInicio),
            allDay: e.todoElDia,
            color,
            contrastColor,
            classNames: [
                `evento-cat-${e.categoria}`,
                ...(e.completado ? ['evento-completado'] : []),
            ],
            extendedProps: {
                categoria: e.categoria,
                descripcion: e.descripcion,
                fechaFin: e.fechaFin,
                completado: e.completado,
                esFin: false,
            },
        };

        if (!e.fechaFin) return [base];

        const finEvent = {
            id: `${e._id}-fin`,
            title: `Fin: ${e.titulo}`,
            start: new Date(e.fechaFin),
            allDay: true,
            color: '#6b7280',
            contrastColor: '#ffffff',
            classNames: ['evento-cat-otro', 'evento-finalizado'],
            extendedProps: {
                categoria: e.categoria,
                descripcion: e.descripcion,
                fechaFin: e.fechaFin,
                completado: e.completado,
                esFin: true,
            },
        };

        return [base, finEvent];
    });

    const handleEventClick = (info: EventClickInfo) => {
        const rawId = info.event.id.replace(/-fin$/, '');
        const evento = eventos.find((e) => e._id === rawId);
        if (evento) onEditEvento(evento);
    };

    const handleDateClick = (info: DateClickInfo) => {
        onDateClick(info.dateStr);
    };

    return (
        <div className="evento-cal-card">
            <div className="evento-filters" role="group" aria-label="Filtrar por categoría">
                <button
                    type="button"
                    className={`evento-chip ${!filtroCategoria ? 'is-active' : ''}`}
                    onClick={() => onFiltroChange('')}
                >
                    Todos
                </button>

                {CATEGORIAS.map((cat) => (
                    <button
                        key={cat}
                        type="button"
                        className={`evento-chip ${filtroCategoria === cat ? 'is-active' : ''}`}
                        style={
                            {
                                '--cat-color': COLORES[cat],
                                '--cat-text': CONTRASTE[cat],
                            } as CSSProperties
                        }
                        onClick={() => onFiltroChange(cat)}
                    >
                        <span className="evento-chip-dot" />
                        {CATEGORIA_LABEL[cat]}
                    </button>
                ))}
            </div>

            <div className="evento-cal">
                <FullCalendar
                    key={isMobile ? 'mobile' : 'desktop'}
                    plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
                    initialView="dayGridMonth"
                    headerToolbar={
                        isMobile
                            ? { left: 'prev,next', center: 'title', right: 'today' }
                            : { left: 'prev,next today', center: 'title', right: 'dayGridMonth,timeGridWeek,timeGridDay' }
                    }
                    footerToolbar={isMobile ? { center: 'dayGridMonth,timeGridDay' } : undefined}
                    buttons={{
                        prev: { iconContent: <ChevronLeft size={18} />, display: 'icon', hint: 'Anterior' },
                        next: { iconContent: <ChevronRight size={18} />, display: 'icon', hint: 'Siguiente' },
                        today: {
                            text: 'Hoy',
                            hint: 'Ir a hoy',
                            iconContent: <CalendarCheck size={16} />,
                            display: isMobile ? 'icon' : 'icon-text',
                        },
                        dayGridMonth: { text: 'Mes' },
                        timeGridWeek: { text: 'Semana' },
                        timeGridDay: { text: 'Día' },
                    }}
                    allDayText="Todo el día"
                    moreLinkText="más"
                    events={calendarEvents}
                    locale="es"
                    height="auto"
                    borderless
                    dayMaxEvents={isMobile ? 2 : 3}
                    eventDisplay="block"
                    eventTimeFormat={{ hour: '2-digit', minute: '2-digit', hour12: false }}
                    eventClick={handleEventClick}
                    dateClick={handleDateClick}
                    headerToolbarClass="evento-cal-header"
                    footerToolbarClass="evento-cal-footer"
                    toolbarTitleClass="evento-cal-title"
                    buttonGroupClass="evento-cal-btn-group"
                    buttonClass={(info) => (info.isSelected ? 'evento-cal-btn is-selected' : 'evento-cal-btn')}
                    dayHeaderClass={(info) =>
                        info.isToday && !info.inPopover
                            ? 'evento-cal-dayheader evento-cal-today-header'
                            : 'evento-cal-dayheader'
                    }
                    dayCellClass={(info) => {
                        if (info.inPopover) return '';
                        const clases: string[] = [];
                        if (dateClickable) clases.push('evento-cal-daycell');
                        if (info.isToday) clases.push('evento-cal-today');
                        return clases.join(' ');
                    }}
                    dayCellTopInnerClass={(info) =>
                        info.text === info.dayNumberText ? 'evento-cal-day-number' : ''
                    }
                    dayLaneClass={(info) => (info.isToday ? 'evento-cal-today-lane' : '')}
                    views={dateClickable ? { timeGrid: { slotLaneClass: 'evento-cal-slot' } } : undefined}
                    rowEventClass="evento-cal-event"
                    columnEventClass="evento-cal-event"
                    moreLinkClass="evento-cal-more"
                    popoverClass="evento-cal-popover"
                />
            </div>
        </div>
    );
};