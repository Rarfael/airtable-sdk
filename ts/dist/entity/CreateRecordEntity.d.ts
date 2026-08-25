import { AirtableEntityBase } from '../AirtableEntityBase';
import type { AirtableSDK } from '../AirtableSDK';
import type { Control } from '../types';
import type { CreateRecord, CreateRecordCreateData } from '../AirtableTypes';
declare class CreateRecordEntity extends AirtableEntityBase<CreateRecord> {
    constructor(client: AirtableSDK, entopts: any);
    make(this: CreateRecordEntity): CreateRecordEntity;
    create(this: any, reqdata?: CreateRecordCreateData, ctrl?: Control): Promise<CreateRecordEntity>;
}
export { CreateRecordEntity };
