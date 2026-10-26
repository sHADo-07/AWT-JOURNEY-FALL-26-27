import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateDroneCustomerOrderTables1792985046809 implements MigrationInterface {
    name = 'CreateDroneCustomerOrderTables1792985046809'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "delivery_orders" ("id" SERIAL NOT NULL, "package_name" character varying NOT NULL, "destination" character varying NOT NULL, "weight_kg" numeric(10,2) NOT NULL, "status" character varying NOT NULL, CONSTRAINT "PK_29e637736a0b5f36946edec3650" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "drones" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, "model" character varying NOT NULL, "max_payload_kg" numeric(10,2) NOT NULL, "battery_capacity" integer NOT NULL, CONSTRAINT "PK_3137fc855d37186eeccd193569f" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "customers" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, "email" character varying NOT NULL, "phone" character varying NOT NULL, "address" character varying NOT NULL, CONSTRAINT "PK_133ec679a801fab5e070f73d3ea" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "customers"`);
        await queryRunner.query(`DROP TABLE "drones"`);
        await queryRunner.query(`DROP TABLE "delivery_orders"`);
    }

}
