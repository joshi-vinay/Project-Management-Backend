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
export class Projects extends Model<
  InferAttributes<Projects>,
  InferCreationAttributes<Projects>
> {
  declare id: CreationOptional<string>;
  declare name: string;
  declare description: string;
  declare company_id: ForeignKey<Company["id"]>;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
  declare createdBy: CreationOptional<string>;
}

Projects.init(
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
    description: {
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
      allowNull: false,
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
    updatedAt: {
      allowNull: false,
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
    createdBy: {
      allowNull: false,
      type: DataTypes.UUID,
      references: { model: "users", key: "id" },
    }
  },
  {
    sequelize,
    tableName: "projects",
    timestamps: true,
  },
);
