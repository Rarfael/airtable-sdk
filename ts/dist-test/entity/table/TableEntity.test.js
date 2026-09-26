"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_path_1 = __importDefault(require("node:path"));
const Fs = __importStar(require("node:fs"));
const node_test_1 = require("node:test");
const node_assert_1 = __importDefault(require("node:assert"));
const live_runner_1 = require("../../live-runner");
const live_entity_1 = require("../../live-entity");
const __1 = require("../../..");
const utility_1 = require("../../utility");
(0, utility_1.loadEnvLocal)(__dirname + '/../../../.env.local');
(0, node_test_1.describe)('TableEntity', async () => {
    // Per-test live pacing. Delay is read from sdk-test-control.json's
    // `test.live.delayMs`; only sleeps when AIRTABLE_TEST_LIVE=TRUE.
    (0, node_test_1.afterEach)((0, utility_1.liveDelay)('AIRTABLE_TEST_LIVE'));
    (0, node_test_1.test)('instance', async () => {
        const testsdk = __1.AirtableSDK.test();
        const ent = testsdk.Table();
        (0, node_assert_1.default)(null != ent);
    });
    (0, node_test_1.test)('basic', async (t) => {
        const live = 'TRUE' === process.env.AIRTABLE_TEST_LIVE;
        for (const op of ['create', 'list']) {
            if (!live && (0, utility_1.maybeSkipControl)(t, 'entityOp', 'table.' + op, live))
                return;
        }
        const setup = basicSetup();
        if (setup.live) {
            return (0, live_entity_1.runLiveEntity)(setup, { "active": true, "alias": { "field": {} }, "fields": { "description": { "a": true, "h": "Description", "n": "description", "r": false, "t": "`$STRING`", "key$": "description", "index$": 0 }, "id": { "a": true, "h": "Id", "n": "id", "r": false, "t": "`$STRING`", "key$": "id", "index$": 1 }, "name": { "a": true, "h": "Name", "n": "name", "r": false, "t": "`$STRING`", "key$": "name", "index$": 2 }, "primaryFieldId": { "a": true, "h": "Primary Field Id", "n": "primaryFieldId", "r": false, "t": "`$STRING`", "key$": "primaryFieldId", "index$": 3 } }, "id": { "field": "id", "name": "id" }, "name": "table", "op": { "create": { "input": "data", "name": "create", "points": [{ "a": true, "co": { "id": "POST /meta/bases/{baseId}/tables", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "k": "param", "n": "base_id", "or": "base_id", "r": true, "t": "`$STRING`", "index$": 0 }] }, "k": "http", "m": "POST", "o": "/meta/bases/{baseId}/tables", "q": { "exist": ["base_id"] }, "r": { "param": { "baseId": "base_id" } }, "s": [{ "lit": "meta" }, { "lit": "bases" }, { "var": "base_id" }, { "lit": "tables" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }], "key$": "create" }, "list": { "input": "data", "name": "list", "points": [{ "a": true, "co": { "id": "GET /meta/bases/{baseId}/tables", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "k": "param", "n": "base_id", "or": "base_id", "r": true, "t": "`$STRING`", "index$": 0 }] }, "k": "http", "m": "GET", "o": "/meta/bases/{baseId}/tables", "q": { "exist": ["base_id"] }, "r": { "param": { "baseId": "base_id" } }, "s": [{ "lit": "meta" }, { "lit": "bases" }, { "var": "base_id" }, { "lit": "tables" }], "t": { "req": "`reqdata`", "res": "`body.tables`" }, "index$": 0 }], "key$": "list" } }, "relations": { "ancestors": [["$.main.kit.entity.base"]] }, "key$": "table", "name__orig": "table", "Name": "Table", "name_": "table", "name-": "table", "NAME": "TABLE", "index$": 4 }, { "active": true, "entity": "table", "key$": "BasicTableFlow", "kind": "basic", "name": "BasicTableFlow", "param": {}, "step": [{ "a": true, "d": {}, "i": { "ref": "table_ref01" }, "m": { "base_id": "base01" }, "o": "create", "s": [], "v": [], "index$": 0 }, { "a": true, "d": {}, "i": {}, "m": { "base_id": "base01" }, "o": "list", "s": [], "v": [{ "apply": "ItemExists", "def": { "ref": "table_ref01" } }], "index$": 1 }] }, 'Table', { "POST /meta/bases/{baseId}/tables": { "protocol": "http", "requestBody": { "required": true, "content": { "application/json": { "schema": { "type": "object", "properties": { "id": { "type": "string", "key$": "id" }, "name": { "type": "string", "key$": "name" }, "primaryFieldId": { "type": "string", "key$": "primaryFieldId" }, "description": { "type": "string", "key$": "description" } }, "x-ref": "#/components/schemas/Table", "index$": 1 } } } }, "parameters": [{ "name": "baseId", "in": "path", "required": true, "schema": { "type": "string" }, "index$": 0 }] }, "GET /meta/bases/{baseId}/tables": { "protocol": "http", "parameters": [{ "name": "baseId", "in": "path", "required": true, "schema": { "type": "string" }, "index$": 0 }] } });
        }
        const client = setup.client;
        const struct = setup.struct;
        const isempty = struct.isempty;
        const select = struct.select;
        // CREATE
        const table_ref01_ent = client.Table();
        let table_ref01_data = setup.data.new.table['table_ref01'];
        table_ref01_data['base_id'] = setup.idmap['base01'];
        table_ref01_data = (await table_ref01_ent.create(table_ref01_data)).data();
        (0, node_assert_1.default)(null != table_ref01_data.id);
        // LIST
        const table_ref01_match = {};
        table_ref01_match['base_id'] = setup.idmap['base01'];
        const table_ref01_list = (await table_ref01_ent.list(table_ref01_match)).map((e) => e.data());
        (0, node_assert_1.default)(!isempty(select(table_ref01_list, { id: table_ref01_data.id })));
    });
});
function basicSetup(extra) {
    // TODO: fix test def options
    const options = {}; // null
    // TODO: needs test utility to resolve path
    const entityDataFile = node_path_1.default.resolve(__dirname, '../../../../.sdk/test/entity/table/TableTestData.json');
    // TODO: file ready util needed?
    const entityDataSource = Fs.readFileSync(entityDataFile).toString('utf8');
    // TODO: need a xlang JSON parse utility in voxgig/struct with better error msgs
    const entityData = JSON.parse(entityDataSource);
    options.entity = entityData.existing;
    let client = __1.AirtableSDK.test(options, extra);
    const struct = client.utility().struct;
    const merge = struct.merge;
    const transform = struct.transform;
    let idmap = transform(['table01', 'table02', 'table03', 'base01', 'base02', 'base03'], {
        '`$PACK`': ['', {
                '`$KEY`': '`$COPY`',
                '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
            }]
    });
    const env = (0, utility_1.envOverride)({
        'AIRTABLE_TEST_TABLE_ENTID': idmap,
        'AIRTABLE_TEST_LIVE': 'FALSE',
        'AIRTABLE_TEST_EXPLAIN': 'FALSE',
        'AIRTABLE_APIKEY': '',
    });
    idmap = env['AIRTABLE_TEST_TABLE_ENTID'];
    const live = 'TRUE' === env.AIRTABLE_TEST_LIVE;
    const transport = (0, live_runner_1.createLiveTransport)();
    if (live) {
        const rawIds = process.env['AIRTABLE_TEST_TABLE_ENTID'];
        idmap = rawIds && rawIds.trim() ? JSON.parse(rawIds) : {};
        if (!idmap || Array.isArray(idmap) || typeof idmap !== 'object') {
            throw new Error('Live ENTID must be a JSON object');
        }
        client = new __1.AirtableSDK(merge([
            // FIRST, so the generated fields below win: sdk-test-control.json's
            // test.client.options adds to the live client, it does not redirect it.
            (0, utility_1.liveClientOptions)(),
            {
                apikey: env.AIRTABLE_APIKEY,
            },
            // 'extra || {}', not a bare 'extra': struct.merge returns UNDEFINED when the
            // last entry is undefined, and basicSetup is normally called with no
            // argument at all - so a bare 'extra' silently discarded the apikey
            // and server values above and handed the SDK undefined. Harmless
            // while there was nothing in that object; not harmless now.
            extra || {},
            { system: { fetch: transport.fetch } }
        ]));
    }
    const setup = {
        idmap,
        env,
        options,
        client,
        struct,
        data: entityData,
        explain: 'TRUE' === env.AIRTABLE_TEST_EXPLAIN,
        live,
        transport,
        now: Date.now(),
    };
    return setup;
}
//# sourceMappingURL=TableEntity.test.js.map