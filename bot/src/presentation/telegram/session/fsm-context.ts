import { Context as BaseContext } from 'telegraf';
import { SessionData } from './session-data';


export type FsmContext = Omit<BaseContext, 'state'> & { session: SessionData };