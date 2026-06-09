export type * from './Device';
export type * from './Transport';
export type * from "./SendTransport";
export type * from "./RecvTransport";
export type * from './RtpParameters';
export type * from './SctpParameters';
export type * from './handlers/HandlerInterface';
export type * from './enhancedEvents';
export type * from './errors';
export type { ScalabilityMode } from './scalabilityModes';

export type AppData = {
	[key: string]: unknown;
};
