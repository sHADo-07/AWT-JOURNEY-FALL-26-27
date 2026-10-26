import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Drone {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column()
  model!: string;

  @Column("numeric", {
    precision: 10,
    scale: 2,
    transformer: { to: (v: number) => v, from: (v: string) => parseFloat(v) },
  })
  maxPayloadKg!: number;

  @Column("int")
  batteryCapacity!: number;
}
