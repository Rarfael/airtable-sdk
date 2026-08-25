import { AirtableEntityBase } from '../AirtableEntityBase';
import type { AirtableSDK } from '../AirtableSDK';
import type { Control } from '../types';
import type { ListRecord, ListRecordListMatch } from '../AirtableTypes';
declare class ListRecordEntity extends AirtableEntityBase<ListRecord> {
    constructor(client: AirtableSDK, entopts: any);
    make(this: ListRecordEntity): ListRecordEntity;
    list(this: any, reqmatch?: ListRecordListMatch, ctrl?: Control): Promise<ListRecordEntity[]>;
}
export { ListRecordEntity };
