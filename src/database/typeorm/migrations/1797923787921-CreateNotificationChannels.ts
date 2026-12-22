import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateNotificationChannels1797923787921 implements MigrationInterface {
    name = 'CreateNotificationChannels1797923787921'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "notifications" ADD "channel" character varying NOT NULL`);
        await queryRunner.query(`ALTER TABLE "users" ADD "pushToken" character varying`);
        await queryRunner.query(`ALTER TABLE "users" ADD CONSTRAINT "UQ_a9426b4f3253b5d655fad433654" UNIQUE ("pushToken")`);
        await queryRunner.query(`ALTER TABLE "users" ADD "phone" character varying(16)`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "phone"`);
        await queryRunner.query(`ALTER TABLE "users" DROP CONSTRAINT "UQ_a9426b4f3253b5d655fad433654"`);
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "pushToken"`);
        await queryRunner.query(`ALTER TABLE "notifications" DROP COLUMN "channel"`);
    }

}
