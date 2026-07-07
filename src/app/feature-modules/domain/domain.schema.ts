import {
  DataTypes,
  Model,
  type CreationOptional,
  type ForeignKey,
  type InferAttributes,
  type InferCreationAttributes,
} from "sequelize";
import type { Company } from "../companies/company.schema.js";
import { sequelize } from "../../connections/pg.connection.js";

export class Domain extends Model<
  InferAttributes<Domain>,
  InferCreationAttributes<Domain>
> {
  declare id: CreationOptional<string>;
  declare name: string;
  declare company_id: ForeignKey<Company["id"]>;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
  declare createdBy: CreationOptional<string>;
}

Domain.init(
  {
    id: {
      type: DataTypes.UUID,
      allowNull: false,
      defaultValue: () => crypto.randomUUID(),
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    company_id: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: "companies",
        key: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "SET NULL",
    },
    createdAt: {
      allowNull: true,
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
    updatedAt: {
      allowNull: true,
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
    createdBy: {
      allowNull: true,
      type: DataTypes.UUID,
      references: {
        model: "users",
        key: "id",
      },
    },
  },
  {
    sequelize,
    tableName: "domain",
    timestamps: true,
  },
);
