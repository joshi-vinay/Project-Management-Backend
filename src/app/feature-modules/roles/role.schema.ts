import {
  DataTypes,
  Model,
  type CreationOptional,
  type ForeignKey,
  type InferAttributes,
  type InferCreationAttributes,
} from "sequelize";
import { Company } from "../companies/company.schema.js";
import { sequelize } from "../../connections/pg.connection.js";
import { Users } from "../users/user.schema.js";

export class Role extends Model<
  InferAttributes<Role>,
  InferCreationAttributes<Role>
> {
  declare id: CreationOptional<string>;
  declare name: string;
  declare company_id: ForeignKey<Company["id"]>;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
  declare createdBy: CreationOptional<string>;
}

Role.init(
  {
    id: {
      type: DataTypes.UUID,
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
      references: { model: Company, key: "id" },
      onUpdate: "CASCADE",
      onDelete: "SET NULL"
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
        model: Users,
        key: "id",
      },
    },
  },
  {
    sequelize,
    tableName: "roles",
    timestamps: true,
  },
);
