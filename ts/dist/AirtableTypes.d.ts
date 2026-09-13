export interface Base {
    id?: string;
    name?: string;
    permissionLevel?: string;
}
export interface BaseListMatch {
    id?: string;
    name?: string;
    permissionLevel?: string;
}
export interface CreateRecord {
    records?: any[];
}
export interface CreateRecordCreateData {
    base_id: string;
    table_id: string;
    records?: any[];
}
export interface GetRecord {
    id?: string;
}
export interface GetRecordLoadMatch {
    base_id: string;
    record_id: string;
    table_id: string;
}
export interface ListRecord {
    createdTime?: string;
    fields?: Record<string, any>;
    id?: string;
}
export interface ListRecordListMatch {
    base_id: string;
    table_id: string;
}
export interface Table {
    description?: string;
    id?: string;
    name?: string;
    primaryFieldId?: string;
}
export interface TableListMatch {
    base_id: string;
}
export interface TableCreateData {
    base_id: string;
    description?: string;
    id?: string;
    name?: string;
    primaryFieldId?: string;
}
