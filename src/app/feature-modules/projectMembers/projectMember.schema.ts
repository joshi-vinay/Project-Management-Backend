import {
  DataTypes,
  Model,
  type CreationOptional,
  type ForeignKey,
  type InferAttributes,
  type InferCreationAttributes,
} from "sequelize";
import { Users } from "../users/user.schema.js";
import { Projects } from "../projects/project.schema.js";
import { Role } from "../roles/role.schema.js";
import { sequelize } from "../../connections/pg.connection.js";

export class ProjectMember extends Model<
  InferAttributes<ProjectMember>,
  InferCreationAttributes<ProjectMember>
> {
  declare id: CreationOptional<string>;
  declare user_id: ForeignKey<Users["id"]>;
  declare project_id: ForeignKey<Projects["id"]>;
  declare role_id: ForeignKey<Role["id"]>;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
  declare createdBy: CreationOptional<string>;
}

ProjectMember.init({
  id: {
    type: DataTypes.UUID,
    defaultValue: () => crypto.randomUUID(),
    allowNull: false,
    primaryKey: true,
  },
  user_id: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: Users,
      key: "id",
    },
  },
  project_id: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: Projects,
      key: "id",
    },
  },
  role_id: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: Role,
      key: "id",
    },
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
  }
},
{
    sequelize,
    tableName: "project_members",
    timestamps: true
}
);
