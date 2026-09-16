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
            "type": "`$STRING`",
          },
          {
            "name": "name",
            "type": "`$STRING`",
          },
          {
            "name": "permissionLevel",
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
                "args": {},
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
                "select": {},
                "transform": {
                  "req": "`reqdata`",
                  "res": "`body.bases`",
                },
                "parts": [
                  "meta",
                  "bases",
                ],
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
                "args": {
                  "params": [
                    {
                      "kind": "param",
                      "name": "base_id",
                      "orig": "base_id",
                      "reqd": True,
                      "type": "`$STRING`",
                    },
                    {
                      "kind": "param",
                      "name": "table_id",
                      "orig": "table_id",
                      "reqd": True,
                      "type": "`$STRING`",
                    },
                  ],
                },
                "kind": "http",
                "method": "POST",
                "orig": "/{baseId}/{tableId}",
                "rename": {
                  "param": {
                    "baseId": "base_id",
                    "tableId": "table_id",
                  },
                },
                "segments": [
                  {
                    "var": "base_id",
                  },
                  {
                    "var": "table_id",
                  },
                ],
                "select": {
                  "exist": [
                    "base_id",
                    "table_id",
                  ],
                },
                "transform": {
                  "req": "`reqdata`",
                  "res": "`body`",
                },
                "parts": [
                  "{base_id}",
                  "{table_id}",
                ],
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
                "args": {
                  "params": [
                    {
                      "kind": "param",
                      "name": "base_id",
                      "orig": "base_id",
                      "reqd": True,
                      "type": "`$STRING`",
                    },
                    {
                      "kind": "param",
                      "name": "record_id",
                      "orig": "record_id",
                      "reqd": True,
                      "type": "`$STRING`",
                    },
                    {
                      "kind": "param",
                      "name": "table_id",
                      "orig": "table_id",
                      "reqd": True,
                      "type": "`$STRING`",
                    },
                  ],
                },
                "kind": "http",
                "method": "GET",
                "orig": "/{baseId}/{tableId}/{recordId}",
                "rename": {
                  "param": {
                    "baseId": "base_id",
                    "recordId": "record_id",
                    "tableId": "table_id",
                  },
                },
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
                "select": {
                  "exist": [
                    "base_id",
                    "record_id",
                    "table_id",
                  ],
                },
                "transform": {
                  "req": "`reqdata`",
                  "res": "`body.fields`",
                },
                "parts": [
                  "{base_id}",
                  "{table_id}",
                  "{record_id}",
                ],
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
            "type": "`$STRING`",
          },
          {
            "name": "fields",
            "type": "`$OBJECT`",
          },
          {
            "name": "id",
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
                "args": {
                  "params": [
                    {
                      "kind": "param",
                      "name": "base_id",
                      "orig": "base_id",
                      "reqd": True,
                      "type": "`$STRING`",
                    },
                    {
                      "kind": "param",
                      "name": "table_id",
                      "orig": "table_id",
                      "reqd": True,
                      "type": "`$STRING`",
                    },
                  ],
                },
                "kind": "http",
                "method": "GET",
                "orig": "/{baseId}/{tableId}",
                "rename": {
                  "param": {
                    "baseId": "base_id",
                    "tableId": "table_id",
                  },
                },
                "segments": [
                  {
                    "var": "base_id",
                  },
                  {
                    "var": "table_id",
                  },
                ],
                "select": {
                  "exist": [
                    "base_id",
                    "table_id",
                  ],
                },
                "transform": {
                  "req": "`reqdata`",
                  "res": "`body.records`",
                },
                "parts": [
                  "{base_id}",
                  "{table_id}",
                ],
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
            "type": "`$STRING`",
          },
          {
            "name": "id",
            "type": "`$STRING`",
          },
          {
            "name": "name",
            "type": "`$STRING`",
          },
          {
            "name": "primaryFieldId",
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
                "args": {
                  "params": [
                    {
                      "kind": "param",
                      "name": "base_id",
                      "orig": "base_id",
                      "reqd": True,
                      "type": "`$STRING`",
                    },
                  ],
                },
                "kind": "http",
                "method": "POST",
                "orig": "/meta/bases/{baseId}/tables",
                "rename": {
                  "param": {
                    "baseId": "base_id",
                  },
                },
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
                "select": {
                  "exist": [
                    "base_id",
                  ],
                },
                "transform": {
                  "req": "`reqdata`",
                  "res": "`body`",
                },
                "parts": [
                  "meta",
                  "bases",
                  "{base_id}",
                  "tables",
                ],
              },
            ],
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
                      "reqd": True,
                      "type": "`$STRING`",
                    },
                  ],
                },
                "kind": "http",
                "method": "GET",
                "orig": "/meta/bases/{baseId}/tables",
                "rename": {
                  "param": {
                    "baseId": "base_id",
                  },
                },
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
                "select": {
                  "exist": [
                    "base_id",
                  ],
                },
                "transform": {
                  "req": "`reqdata`",
                  "res": "`body.tables`",
                },
                "parts": [
                  "meta",
                  "bases",
                  "{base_id}",
                  "tables",
                ],
              },
            ],
          },
        },
        "relations": {
          "ancestors": [
            [
              "bas",
            ],
          ],
        },
      },
    },
    }
