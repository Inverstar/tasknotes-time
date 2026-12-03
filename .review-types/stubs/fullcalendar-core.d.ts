export const Calendar: any;
export const CalendarOptions: any;
export const DateSelectArg: any;
export const EventClickArg: any;
export const EventDropArg: any;
export const EventInput: any;
export const EventMountArg: any;
export const EventSourceFuncArg: any;

export type Calendar = any;
export type CalendarApi = {
	view: {
		type: string;
		currentStart: Date;
		currentEnd: Date;
	};
	gotoDate(date: Date): void;
	incrementDate(delta: { days?: number; months?: number; years?: number }): void;
	prev(): void;
	next(): void;
};
export type CalendarOptions = any;
export type DateSelectArg = any;
export type EventClickArg = any;
export type EventDropArg = any;
export type EventMountArg = any;
export type EventSourceFuncArg = any;
