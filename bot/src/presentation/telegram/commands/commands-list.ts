import { COMMANDS } from './commands.enum';

export const CommandsList = [
  {
    command: '/' + COMMANDS.Start,
    description: 'Starts the bot',
  },
  {
    command: '/' + COMMANDS.UpdatePlan,
    description: 'updating plan',
  },
  {
    command: '/' + COMMANDS.SendSales,
    description: 'send sales per turn',
  },
];