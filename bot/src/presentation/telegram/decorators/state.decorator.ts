import { FsmContext } from '../session/fsm-context';
import { FsmService } from '../fsm/finite-state-machine.service';
import { BOT_STATES } from '../fsm/bot-states.enum';


export function State(requiredState: BOT_STATES) {
  return function (
    target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor,
  ) {

    const originalMethod = descriptor.value;

    descriptor.value = async function (...args: any[]) {

      const ctx: FsmContext = args.find((a: any) => a?.session?.state);
      const next: Function = args.find((a: any) => typeof  a === 'function');


      if (!ctx) {
        console.warn('State decorator: ctx not found');
        return;
      }

      if (!FsmService.isState(ctx, requiredState)) {
        return next();
      }

      return await originalMethod.apply(this, args);
    };

    return descriptor;
  };
}