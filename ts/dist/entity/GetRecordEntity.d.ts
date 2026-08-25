import { AirtableEntityBase } from '../AirtableEntityBase';
import type { AirtableSDK } from '../AirtableSDK';
import type { Control } from '../types';
import type { GetRecord, GetRecordLoadMatch } from '../AirtableTypes';
declare class GetRecordEntity extends AirtableEntityBase<GetRecord> {
    constructor(client: AirtableSDK, entopts: any);
    make(this: GetRecordEntity): GetRecordEntity;
    load(this: any, reqmatch?: GetRecordLoadMatch, ctrl?: Control): Promise<GetRecordEntity>;
}
export { GetRecordEntity };
