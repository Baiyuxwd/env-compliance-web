import { buildPipelineTools } from './pipeline.js';

export const name = 'env-pipeline-cn';
export const inject = ['tools'];

export function apply(ctx) {
  for (const tool of buildPipelineTools(ctx)) {
    ctx.effect(() => ctx.tools.register(tool), `env-pipeline-cn.${tool.name}`);
  }
}
