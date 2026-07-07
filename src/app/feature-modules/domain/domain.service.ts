import type { Transaction } from "sequelize";
import domainRepo from "./domain.repo.js";
import { DomainResponse } from "./domain.response.js";
import type { domain } from "./domain.types.js";

const add = async(domain: Omit<domain, "id">, transaction?: Transaction) => {
    try {
        await domainRepo.add(domain, transaction);
        return DomainResponse.DOMAIN_ADDED_SUCCESSFULLY;
    } catch (error) {
        console.log(error);
        
        throw error;
    }
}

export default{
    add
}