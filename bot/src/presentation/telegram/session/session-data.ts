import { BOT_STATES } from '../fsm/bot-states.enum';


export interface SessionData {
  state: BOT_STATES;
}