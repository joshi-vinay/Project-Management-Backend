import type { Transaction } from "sequelize";
import { Domain } from "./domain.schema.js";
import type { domain } from "./domain.types.js";

const add = (domain: Omit<domain, "id">, transaction?: Transaction) => Domain.create(domain, transaction ? { transaction } : {});

export default{
    add
}