import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class DeliveryOrder {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  packageName!: string;

  @Column()
  destination!: string;

  @Column("numeric", {
    precision: 10,
    scale: 2,
    transformer: { to: (v: number) => v, from: (v: string) => parseFloat(v) },
  })
  weightKg!: number;

  @Column()
  status!: string;
}
