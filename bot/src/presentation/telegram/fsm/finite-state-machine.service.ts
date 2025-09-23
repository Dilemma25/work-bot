import type { FsmContext } from '../session/fsm-context';
import { BOT_STATES } from './bot-states.enum';


export class FsmService {
  static getState(ctx: FsmContext): BOT_STATES {
    return ctx.session?.state ?? BOT_STATES.idle;
  }

  static setState(ctx: FsmContext, newState: BOT_STATES): void {
    if (ctx.session?.state === newState) {
      return;
    }

    ctx.session.state = newState;
  }

  static isState(ctx: FsmContext, state: BOT_STATES) {
    return ctx.session?.state === state;
  }
}