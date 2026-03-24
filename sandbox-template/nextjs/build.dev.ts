import { Template, defaultBuildLogger } from 'e2b'
import { template } from './template'

async function main() {
  await Template.build(template, 'lovable-emran-next-js-dev', {
    onBuildLogs: defaultBuildLogger(),
  });
}

main().catch(console.error);