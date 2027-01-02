import { tools } from './tools.js';

export const name = 'env-compliance-cn';
export const inject = ['tools'];

export function apply(ctx) {
  for (const tool of tools) {
    ctx.effect(() => ctx.tools.register(tool), `env-compliance-cn.${tool.name}`);
  }
}
