// Generates a TypeORM migration in src/database/typeorm/migrations/.
//
// Without a name, `typeorm migration:generate` treats the folder as the file
// name and writes `<timestamp>-migrations.ts` one level up, outside the folder
// the app and tests load migrations from. This script requires the name.
//
// Usage: npm run migration:generate -- AddSomething
//        npm run migration:generate --name=AddSomething
import { execSync } from 'node:child_process';

const name = process.argv[2] ?? process.env.npm_config_name;

if (!name || !/^[A-Za-z][A-Za-z0-9]*$/.test(name)) {
  console.error(
    name
      ? `Invalid migration name "${name}": use PascalCase letters and digits only.`
      : 'Missing migration name.',
  );
  console.error('Usage: npm run migration:generate -- AddSomething');
  process.exit(1);
}

const run = (command) => execSync(command, { stdio: 'inherit' });

try {
  run('nest build');
  run(
    `typeorm migration:generate -d dist/cli/typeorm/data-source.js src/database/typeorm/migrations/${name}`,
  );
} catch (error) {
  process.exit(error.status ?? 1);
}
