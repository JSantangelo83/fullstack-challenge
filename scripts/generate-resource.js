// Runs the hygen resource generator, then prints the steps it can't do.
//
// Usage: npm run generate:resource -- --name notification [--plural ...]
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { parseArgs } from 'node:util';

const args = process.argv.slice(2);

try {
  execFileSync('hygen', ['resource', 'new', ...args], { stdio: 'inherit' });
} catch (error) {
  process.exit(error.status ?? 1);
}

const { values } = parseArgs({
  args,
  options: { name: { type: 'string' }, plural: { type: 'string' } },
  strict: false,
});
const generator = createRequire(import.meta.url)(
  '../_templates/resource/new/index.js',
);
const { kebab, kebabPlural, PascalPlural } = generator.params({ args: values });

console.log(`
${PascalPlural} created. Next steps:
  1. Add the fields to src/${kebabPlural}/${kebab}.ts, ${kebab}.typeorm.entity.ts,
     ${kebab}.typeorm.mapper.ts and test/fixtures/${kebabPlural}.fixtures.ts.
  2. Don't forget the migration, or the table won't exist:
       npm run migration:generate -- Create${PascalPlural}
       npm run migration:run
  3. Set the rules in src/${kebabPlural}/${kebabPlural}.policy.ts (only admins are allowed by default).
`);
