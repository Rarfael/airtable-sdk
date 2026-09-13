"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FEATURE_PLUGINS = exports.config = void 0;
const TestFeature_1 = require("./feature/test/TestFeature");
const FEATURE_CLASS = {
    test: TestFeature_1.TestFeature,
};
// Per-feature plugin DEFINITIONS (voxgig/plugin `Definition` values), from
// the model's active plugin groups. A feature that takes a `plugins` option
// (secrets over sekreto) reads its own entry; a feature with no plugins has
// none. Named imports above make each definition statically reachable, so
// an SDK carries exactly the plugin modules its model selects — the same
// leanness the old side-effect registry imports bought, without a registry.
const FEATURE_PLUGINS = {};
exports.FEATURE_PLUGINS = FEATURE_PLUGINS;
class Config {
    makeFeature(fn) {
        const fc = FEATURE_CLASS[fn];
        const fi = new fc();
        // TODO: errors etc
        return fi;
    }
    // False for a feature added at runtime via options.extend (station's
    // adopt path) - the constructor uses this to skip makeFeature for names
    // no generated class backs.
    hasFeature(fn) {
        return null != FEATURE_CLASS[fn];
    }
    main = {
        name: 'Airtable',
        slug: "airtable",
        version: "0.0.1",
        target: "ts",
    };
    feature = {
        test: {
            "options": {
                "active": false
            },
            "transport": "base"
        },
    };
    options = {
        base: "https://api.airtable.com/v0",
        auth: {
            prefix: 'Bearer',
        },
        headers: {
            "content-type": "application/json"
        },
        entity: {
            base: {},
            create_record: {},
            get_record: {},
            list_record: {},
            table: {},
        }
    };
    entity = {
        "base": {
            "fields": [
                {
                    "name": "id",
                    "type": "`$STRING`"
                },
                {
                    "name": "name",
                    "type": "`$STRING`"
                },
                {
                    "name": "permissionLevel",
                    "type": "`$STRING`"
                }
            ],
            "id": {
                "field": "id",
                "name": "id"
            },
            "name": "base",
            "op": {
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
                            "args": {},
                            "kind": "http",
                            "method": "GET",
                            "orig": "/meta/bases",
                            "segments": [
                                {
                                    "lit": "meta"
                                },
                                {
                                    "lit": "bases"
                                }
                            ],
                            "select": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.bases`"
                            },
                            "parts": [
                                "meta",
                                "bases"
                            ]
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        },
        "create_record": {
            "fields": [
                {
                    "name": "records",
                    "type": "`$ARRAY`"
                }
            ],
            "name": "create_record",
            "op": {
                "create": {
                    "input": "data",
                    "name": "create",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "kind": "param",
                                        "name": "base_id",
                                        "orig": "base_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "kind": "param",
                                        "name": "table_id",
                                        "orig": "table_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "POST",
                            "orig": "/{baseId}/{tableId}",
                            "rename": {
                                "param": {
                                    "baseId": "base_id",
                                    "tableId": "table_id"
                                }
                            },
                            "segments": [
                                {
                                    "var": "base_id"
                                },
                                {
                                    "var": "table_id"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "base_id",
                                    "table_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "{base_id}",
                                "{table_id}"
                            ]
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        },
        "get_record": {
            "fields": [
                {
                    "name": "id",
                    "type": "`$STRING`"
                }
            ],
            "id": {
                "field": "id",
                "name": "id",
                "parts": [
                    "base_id",
                    "table_id",
                    "record_id"
                ],
                "sep": "/"
            },
            "name": "get_record",
            "op": {
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "kind": "param",
                                        "name": "base_id",
                                        "orig": "base_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "kind": "param",
                                        "name": "record_id",
                                        "orig": "record_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "kind": "param",
                                        "name": "table_id",
                                        "orig": "table_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/{baseId}/{tableId}/{recordId}",
                            "rename": {
                                "param": {
                                    "baseId": "base_id",
                                    "recordId": "record_id",
                                    "tableId": "table_id"
                                }
                            },
                            "segments": [
                                {
                                    "var": "base_id"
                                },
                                {
                                    "var": "table_id"
                                },
                                {
                                    "var": "record_id"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "base_id",
                                    "record_id",
                                    "table_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.fields`"
                            },
                            "parts": [
                                "{base_id}",
                                "{table_id}",
                                "{record_id}"
                            ]
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        },
        "list_record": {
            "fields": [
                {
                    "name": "createdTime",
                    "type": "`$STRING`"
                },
                {
                    "name": "fields",
                    "type": "`$OBJECT`"
                },
                {
                    "name": "id",
                    "type": "`$STRING`"
                }
            ],
            "id": {
                "field": "id",
                "name": "id"
            },
            "name": "list_record",
            "op": {
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "kind": "param",
                                        "name": "base_id",
                                        "orig": "base_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    },
                                    {
                                        "kind": "param",
                                        "name": "table_id",
                                        "orig": "table_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/{baseId}/{tableId}",
                            "rename": {
                                "param": {
                                    "baseId": "base_id",
                                    "tableId": "table_id"
                                }
                            },
                            "segments": [
                                {
                                    "var": "base_id"
                                },
                                {
                                    "var": "table_id"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "base_id",
                                    "table_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.records`"
                            },
                            "parts": [
                                "{base_id}",
                                "{table_id}"
                            ]
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        },
        "table": {
            "fields": [
                {
                    "name": "description",
                    "type": "`$STRING`"
                },
                {
                    "name": "id",
                    "type": "`$STRING`"
                },
                {
                    "name": "name",
                    "type": "`$STRING`"
                },
                {
                    "name": "primaryFieldId",
                    "type": "`$STRING`"
                }
            ],
            "id": {
                "field": "id",
                "name": "id"
            },
            "name": "table",
            "op": {
                "create": {
                    "input": "data",
                    "name": "create",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "kind": "param",
                                        "name": "base_id",
                                        "orig": "base_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "POST",
                            "orig": "/meta/bases/{baseId}/tables",
                            "rename": {
                                "param": {
                                    "baseId": "base_id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "meta"
                                },
                                {
                                    "lit": "bases"
                                },
                                {
                                    "var": "base_id"
                                },
                                {
                                    "lit": "tables"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "base_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "parts": [
                                "meta",
                                "bases",
                                "{base_id}",
                                "tables"
                            ]
                        }
                    ]
                },
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
                            "args": {
                                "params": [
                                    {
                                        "kind": "param",
                                        "name": "base_id",
                                        "orig": "base_id",
                                        "reqd": true,
                                        "type": "`$STRING`"
                                    }
                                ]
                            },
                            "kind": "http",
                            "method": "GET",
                            "orig": "/meta/bases/{baseId}/tables",
                            "rename": {
                                "param": {
                                    "baseId": "base_id"
                                }
                            },
                            "segments": [
                                {
                                    "lit": "meta"
                                },
                                {
                                    "lit": "bases"
                                },
                                {
                                    "var": "base_id"
                                },
                                {
                                    "lit": "tables"
                                }
                            ],
                            "select": {
                                "exist": [
                                    "base_id"
                                ]
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.tables`"
                            },
                            "parts": [
                                "meta",
                                "bases",
                                "{base_id}",
                                "tables"
                            ]
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": [
                    [
                        "bas"
                    ]
                ]
            }
        }
    };
}
const config = new Config();
exports.config = config;
//# sourceMappingURL=Config.js.map