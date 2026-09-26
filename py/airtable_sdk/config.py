# Airtable SDK configuration


# The sekreto plugin DEFINITIONS the model selected per feature, imported
# above by name from the modules the catalogue's active `plugin.def`
# entries declare. Handed to each feature (secrets builds its Sekreto
# with them): a provider kind not listed here is unknown to that SDK.
FEATURE_PLUGINS = {
}


_shared_config = None


def shared_config():
    """Return the process-wide config, built once on first use.

    The SDK reads the config on every request and never writes to it, so one
    instance is shared by every client rather than rebuilt per client.

    The returned dict is shared: treat it as read-only. Callers that need to
    mutate should use make_config, which always returns a fresh copy.
    """
    global _shared_config
    if _shared_config is None:
        _shared_config = make_config()
    return _shared_config


def make_config():
    """Build a fresh, fully materialised config dict.

    Every call rebuilds the whole structure, so prefer shared_config unless
    you need a private copy you intend to mutate.
    """
    return {
        "main": {
            "name": "Airtable",
            "slug": "airtable",
            "version": "0.0.1",
            "target": "py",
        },
        "feature": {
            "debug": {
        "options": {
          "active": False,
          "max": 100,
          "redact": [
            "authorization",
            "cookie",
            "set-cookie",
            "api-key",
            "apikey",
            "x-api-key",
            "idempotency-key",
          ],
        },
        "optspec": {
          "now": "`$FUNCTION`",
          "onEntry": "`$FUNCTION`",
        },
        "strict": False,
        "transport": "none",
      },
            "idempotency": {
        "options": {
          "active": False,
          "header": "Idempotency-Key",
          "methods": [
            "POST",
            "PUT",
            "PATCH",
            "DELETE",
          ],
          "ops": [
            "create",
            "update",
            "remove",
          ],
        },
        "optspec": {
          "keygen": "`$FUNCTION`",
        },
        "strict": False,
        "transport": "none",
      },
            "metrics": {
        "options": {
          "active": False,
        },
        "optspec": {
          "now": "`$FUNCTION`",
        },
        "strict": False,
        "transport": "none",
      },
            "paging": {
        "options": {
          "active": False,
          "afterVar": "after",
          "cursorParam": "cursor",
          "firstVar": "first",
          "limitParam": "limit",
          "pageParam": "page",
          "startPage": 1,
        },
        "optspec": {
          "limit": "`$NUMBER`",
          "ops": "`$LIST`",
        },
        "strict": False,
        "transport": "none",
      },
            "ratelimit": {
        "options": {
          "active": False,
          "burst": 5,
          "rate": 5,
        },
        "optspec": {
          "now": "`$FUNCTION`",
          "sleep": "`$FUNCTION`",
        },
        "strict": False,
        "transport": "wrap",
      },
            "retry": {
        "options": {
          "active": False,
          "factor": 2,
          "maxDelay": 2000,
          "minDelay": 50,
          "retries": 2,
          "statuses": [
            408,
            425,
            429,
            500,
            502,
            503,
            504,
          ],
        },
        "optspec": {
          "jitter": "`$BOOLEAN`",
          "sleep": "`$FUNCTION`",
        },
        "strict": False,
        "transport": "wrap",
      },
            "test": {
        "options": {
          "active": False,
        },
        "optspec": {
          "entity": "`$MAP`",
          "net": "`$MAP`",
        },
        "strict": False,
        "transport": "base",
      },
            "timeout": {
        "options": {
          "active": False,
          "ms": 30000,
        },
        "optspec": {
          "clearTimer": "`$FUNCTION`",
          "setTimer": "`$FUNCTION`",
        },
        "strict": False,
        "transport": "wrap",
      },
        },
        "options": {
            "base": "https://api.airtable.com/v0",
            "auth": {
                "prefix": "Bearer",
            },
            "headers": {
        "content-type": "application/json",
      },
            "entity": {
                "base": {},
                "create_record": {},
                "get_record": {},
                "list_record": {},
                "table": {},
            },
        },
        "entity": {
      "base": {
        "fields": [
          {
            "name": "id",
            "title": "Id",
            "type": "`$STRING`",
          },
          {
            "name": "name",
            "title": "Name",
            "type": "`$STRING`",
          },
          {
            "name": "permissionLevel",
            "title": "Permission Level",
            "type": "`$STRING`",
          },
        ],
        "id": {
          "field": "id",
          "name": "id",
        },
        "name": "base",
        "op": {
          "list": {
            "input": "data",
            "name": "list",
            "points": [
              {
                "kind": "http",
                "method": "GET",
                "orig": "/meta/bases",
                "segments": [
                  {
                    "lit": "meta",
                  },
                  {
                    "lit": "bases",
                  },
                ],
                "parts": [
                  "meta",
                  "bases",
                ],
                "rename": {},
                "transform": {
                  "req": "`reqdata`",
                  "res": "`body.bases`",
                },
                "args": {},
                "select": {},
              },
            ],
          },
        },
        "relations": {
          "ancestors": [],
        },
      },
      "create_record": {
        "fields": [
          {
            "name": "records",
            "title": "Records",
            "type": "`$ARRAY`",
          },
        ],
        "name": "create_record",
        "op": {
          "create": {
            "input": "data",
            "name": "create",
            "points": [
              {
                "kind": "http",
                "method": "POST",
                "orig": "/{baseId}/{tableId}",
                "segments": [
                  {
                    "var": "base_id",
                  },
                  {
                    "var": "table_id",
                  },
                ],
                "parts": [
                  "{base_id}",
                  "{table_id}",
                ],
                "rename": {
                  "param": {
                    "baseId": "base_id",
                    "tableId": "table_id",
                  },
                },
                "transform": {
                  "req": "`reqdata`",
                  "res": "`body`",
                },
                "args": {
                  "params": [
                    {
                      "name": "base_id",
                      "orig": "base_id",
                      "type": "`$STRING`",
                      "kind": "param",
                      "reqd": True,
                    },
                    {
                      "name": "table_id",
                      "orig": "table_id",
                      "type": "`$STRING`",
                      "kind": "param",
                      "reqd": True,
                    },
                  ],
                },
                "select": {
                  "exist": [
                    "base_id",
                    "table_id",
                  ],
                },
              },
            ],
          },
        },
        "relations": {
          "ancestors": [],
        },
      },
      "get_record": {
        "fields": [
          {
            "name": "id",
            "title": "Id",
            "type": "`$STRING`",
          },
        ],
        "id": {
          "field": "id",
          "name": "id",
          "parts": [
            "base_id",
            "table_id",
            "record_id",
          ],
          "sep": "/",
        },
        "name": "get_record",
        "op": {
          "load": {
            "input": "data",
            "name": "load",
            "points": [
              {
                "kind": "http",
                "method": "GET",
                "orig": "/{baseId}/{tableId}/{recordId}",
                "segments": [
                  {
                    "var": "base_id",
                  },
                  {
                    "var": "table_id",
                  },
                  {
                    "var": "record_id",
                  },
                ],
                "parts": [
                  "{base_id}",
                  "{table_id}",
                  "{record_id}",
                ],
                "rename": {
                  "param": {
                    "baseId": "base_id",
                    "recordId": "record_id",
                    "tableId": "table_id",
                  },
                },
                "transform": {
                  "req": "`reqdata`",
                  "res": "`body.fields`",
                },
                "args": {
                  "params": [
                    {
                      "name": "base_id",
                      "orig": "base_id",
                      "type": "`$STRING`",
                      "kind": "param",
                      "reqd": True,
                    },
                    {
                      "name": "record_id",
                      "orig": "record_id",
                      "type": "`$STRING`",
                      "kind": "param",
                      "reqd": True,
                    },
                    {
                      "name": "table_id",
                      "orig": "table_id",
                      "type": "`$STRING`",
                      "kind": "param",
                      "reqd": True,
                    },
                  ],
                },
                "select": {
                  "exist": [
                    "base_id",
                    "record_id",
                    "table_id",
                  ],
                },
              },
            ],
          },
        },
        "relations": {
          "ancestors": [],
        },
      },
      "list_record": {
        "fields": [
          {
            "name": "createdTime",
            "title": "Created Time",
            "type": "`$STRING`",
          },
          {
            "name": "fields",
            "title": "Fields",
            "type": "`$OBJECT`",
          },
          {
            "name": "id",
            "title": "Id",
            "type": "`$STRING`",
          },
        ],
        "id": {
          "field": "id",
          "name": "id",
        },
        "name": "list_record",
        "op": {
          "list": {
            "input": "data",
            "name": "list",
            "points": [
              {
                "kind": "http",
                "method": "GET",
                "orig": "/{baseId}/{tableId}",
                "segments": [
                  {
                    "var": "base_id",
                  },
                  {
                    "var": "table_id",
                  },
                ],
                "parts": [
                  "{base_id}",
                  "{table_id}",
                ],
                "rename": {
                  "param": {
                    "baseId": "base_id",
                    "tableId": "table_id",
                  },
                },
                "transform": {
                  "req": "`reqdata`",
                  "res": "`body.records`",
                },
                "args": {
                  "params": [
                    {
                      "name": "base_id",
                      "orig": "base_id",
                      "type": "`$STRING`",
                      "kind": "param",
                      "reqd": True,
                    },
                    {
                      "name": "table_id",
                      "orig": "table_id",
                      "type": "`$STRING`",
                      "kind": "param",
                      "reqd": True,
                    },
                  ],
                },
                "select": {
                  "exist": [
                    "base_id",
                    "table_id",
                  ],
                },
              },
            ],
          },
        },
        "relations": {
          "ancestors": [],
        },
      },
      "table": {
        "fields": [
          {
            "name": "description",
            "title": "Description",
            "type": "`$STRING`",
          },
          {
            "name": "id",
            "title": "Id",
            "type": "`$STRING`",
          },
          {
            "name": "name",
            "title": "Name",
            "type": "`$STRING`",
          },
          {
            "name": "primaryFieldId",
            "title": "Primary Field Id",
            "type": "`$STRING`",
          },
        ],
        "id": {
          "field": "id",
          "name": "id",
        },
        "name": "table",
        "op": {
          "create": {
            "input": "data",
            "name": "create",
            "points": [
              {
                "kind": "http",
                "method": "POST",
                "orig": "/meta/bases/{baseId}/tables",
                "segments": [
                  {
                    "lit": "meta",
                  },
                  {
                    "lit": "bases",
                  },
                  {
                    "var": "base_id",
                  },
                  {
                    "lit": "tables",
                  },
                ],
                "parts": [
                  "meta",
                  "bases",
                  "{base_id}",
                  "tables",
                ],
                "rename": {
                  "param": {
                    "baseId": "base_id",
                  },
                },
                "transform": {
                  "req": "`reqdata`",
                  "res": "`body`",
                },
                "args": {
                  "params": [
                    {
                      "name": "base_id",
                      "orig": "base_id",
                      "type": "`$STRING`",
                      "kind": "param",
                      "reqd": True,
                    },
                  ],
                },
                "select": {
                  "exist": [
                    "base_id",
                  ],
                },
              },
            ],
          },
          "list": {
            "input": "data",
            "name": "list",
            "points": [
              {
                "kind": "http",
                "method": "GET",
                "orig": "/meta/bases/{baseId}/tables",
                "segments": [
                  {
                    "lit": "meta",
                  },
                  {
                    "lit": "bases",
                  },
                  {
                    "var": "base_id",
                  },
                  {
                    "lit": "tables",
                  },
                ],
                "parts": [
                  "meta",
                  "bases",
                  "{base_id}",
                  "tables",
                ],
                "rename": {
                  "param": {
                    "baseId": "base_id",
                  },
                },
                "transform": {
                  "req": "`reqdata`",
                  "res": "`body.tables`",
                },
                "args": {
                  "params": [
                    {
                      "name": "base_id",
                      "orig": "base_id",
                      "type": "`$STRING`",
                      "kind": "param",
                      "reqd": True,
                    },
                  ],
                },
                "select": {
                  "exist": [
                    "base_id",
                  ],
                },
              },
            ],
          },
        },
        "relations": {
          "ancestors": [
            [
              "$.main.kit.entity.base",
            ],
          ],
        },
      },
    },
    }
