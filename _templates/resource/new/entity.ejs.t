---
to: src/<%= kebabPlural %>/<%= kebab %>.typeorm.entity.ts
---
import { Entity, PrimaryGeneratedColumn } from 'typeorm';
import type { <%= Pascal %> } from './<%= kebab %>.js';

@Entity('<%= table %>')
export class <%= Pascal %>Entity implements <%= Pascal %> {
  @PrimaryGeneratedColumn('uuid') id: string;
  // One column per field of <%= camel %>Schema, e.g. `@Column() title: string;`
  // (import Column from 'typeorm'). Then run `npm run migration:generate -- Create<%= PascalPlural %>`.
}
