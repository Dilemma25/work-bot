import { BOT_COMMANDS } from './commands.enum';

export const CommandsList = [
  {
    command: '/' + BOT_COMMANDS.Start,
    description: 'Starts the bot',
  },
  {
    command: '/' + BOT_COMMANDS.UpdatePlan,
    description: 'updating plan',
  },
  {
    command: '/' + BOT_COMMANDS.SendSales,
    description: 'send daily-sales per turn',
  },
];