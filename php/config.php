<?php
declare(strict_types=1);

// Airtable SDK configuration

class AirtableConfig
{
    /** @var array<string,mixed>|null */
    private static ?array $shared_config = null;

    /**
     * Return the process-wide config, built once on first use. The SDK reads
     * the config on every request and never writes to it, so one instance is
     * shared by every client rather than rebuilt per client.
     *
     * PHP arrays are copy-on-write, so callers that do mutate the result get
     * their own copy and cannot disturb the shared one.
     */
    public static function shared_config(): array
    {
        if (self::$shared_config === null) {
            self::$shared_config = self::make_config();
        }
        return self::$shared_config;
    }

    /**
     * Build a fresh, fully materialised config array. Every call rebuilds the
     * whole structure, so prefer shared_config unless you need a private copy.
     */
    public static function make_config(): array
    {
        return [
            "main" => [
                "name" => "Airtable",
                "slug" => "airtable",
                "version" => "0.0.1",
                "target" => "php",
            ],
            "feature" => [
                "test" => [
          'options' => [
            'active' => false,
          ],
          'transport' => 'base',
        ],
            ],
            "options" => [
                "base" => "https://api.airtable.com/v0",
                "auth" => [
                    "prefix" => "Bearer",
                ],
                "headers" => [
          'content-type' => 'application/json',
        ],
                "entity" => [
                    "base" => [],
                    "create_record" => [],
                    "get_record" => [],
                    "list_record" => [],
                    "table" => [],
                ],
            ],
            "entity" => [
        'base' => [
          'fields' => [
            [
              'name' => 'id',
              'type' => '`$STRING`',
            ],
            [
              'name' => 'name',
              'type' => '`$STRING`',
            ],
            [
              'name' => 'permissionLevel',
              'type' => '`$STRING`',
            ],
          ],
          'id' => [
            'field' => 'id',
            'name' => 'id',
          ],
          'name' => 'base',
          'op' => [
            'list' => [
              'input' => 'data',
              'name' => 'list',
              'points' => [
                [
                  'args' => [],
                  'kind' => 'http',
                  'method' => 'GET',
                  'orig' => '/meta/bases',
                  'segments' => [
                    [
                      'lit' => 'meta',
                    ],
                    [
                      'lit' => 'bases',
                    ],
                  ],
                  'select' => [],
                  'transform' => [
                    'req' => '`reqdata`',
                    'res' => '`body.bases`',
                  ],
                  'parts' => [
                    'meta',
                    'bases',
                  ],
                ],
              ],
            ],
          ],
          'relations' => [
            'ancestors' => [],
          ],
        ],
        'create_record' => [
          'fields' => [
            [
              'name' => 'records',
              'type' => '`$ARRAY`',
            ],
          ],
          'name' => 'create_record',
          'op' => [
            'create' => [
              'input' => 'data',
              'name' => 'create',
              'points' => [
                [
                  'args' => [
                    'params' => [
                      [
                        'kind' => 'param',
                        'name' => 'base_id',
                        'orig' => 'base_id',
                        'reqd' => true,
                        'type' => '`$STRING`',
                      ],
                      [
                        'kind' => 'param',
                        'name' => 'table_id',
                        'orig' => 'table_id',
                        'reqd' => true,
                        'type' => '`$STRING`',
                      ],
                    ],
                  ],
                  'kind' => 'http',
                  'method' => 'POST',
                  'orig' => '/{baseId}/{tableId}',
                  'rename' => [
                    'param' => [
                      'baseId' => 'base_id',
                      'tableId' => 'table_id',
                    ],
                  ],
                  'segments' => [
                    [
                      'var' => 'base_id',
                    ],
                    [
                      'var' => 'table_id',
                    ],
                  ],
                  'select' => [
                    'exist' => [
                      'base_id',
                      'table_id',
                    ],
                  ],
                  'transform' => [
                    'req' => '`reqdata`',
                    'res' => '`body`',
                  ],
                  'parts' => [
                    '{base_id}',
                    '{table_id}',
                  ],
                ],
              ],
            ],
          ],
          'relations' => [
            'ancestors' => [],
          ],
        ],
        'get_record' => [
          'fields' => [
            [
              'name' => 'id',
              'type' => '`$STRING`',
            ],
          ],
          'id' => [
            'field' => 'id',
            'name' => 'id',
            'parts' => [
              'base_id',
              'table_id',
              'record_id',
            ],
            'sep' => '/',
          ],
          'name' => 'get_record',
          'op' => [
            'load' => [
              'input' => 'data',
              'name' => 'load',
              'points' => [
                [
                  'args' => [
                    'params' => [
                      [
                        'kind' => 'param',
                        'name' => 'base_id',
                        'orig' => 'base_id',
                        'reqd' => true,
                        'type' => '`$STRING`',
                      ],
                      [
                        'kind' => 'param',
                        'name' => 'record_id',
                        'orig' => 'record_id',
                        'reqd' => true,
                        'type' => '`$STRING`',
                      ],
                      [
                        'kind' => 'param',
                        'name' => 'table_id',
                        'orig' => 'table_id',
                        'reqd' => true,
                        'type' => '`$STRING`',
                      ],
                    ],
                  ],
                  'kind' => 'http',
                  'method' => 'GET',
                  'orig' => '/{baseId}/{tableId}/{recordId}',
                  'rename' => [
                    'param' => [
                      'baseId' => 'base_id',
                      'recordId' => 'record_id',
                      'tableId' => 'table_id',
                    ],
                  ],
                  'segments' => [
                    [
                      'var' => 'base_id',
                    ],
                    [
                      'var' => 'table_id',
                    ],
                    [
                      'var' => 'record_id',
                    ],
                  ],
                  'select' => [
                    'exist' => [
                      'base_id',
                      'record_id',
                      'table_id',
                    ],
                  ],
                  'transform' => [
                    'req' => '`reqdata`',
                    'res' => '`body.fields`',
                  ],
                  'parts' => [
                    '{base_id}',
                    '{table_id}',
                    '{record_id}',
                  ],
                ],
              ],
            ],
          ],
          'relations' => [
            'ancestors' => [],
          ],
        ],
        'list_record' => [
          'fields' => [
            [
              'name' => 'createdTime',
              'type' => '`$STRING`',
            ],
            [
              'name' => 'fields',
              'type' => '`$OBJECT`',
            ],
            [
              'name' => 'id',
              'type' => '`$STRING`',
            ],
          ],
          'id' => [
            'field' => 'id',
            'name' => 'id',
          ],
          'name' => 'list_record',
          'op' => [
            'list' => [
              'input' => 'data',
              'name' => 'list',
              'points' => [
                [
                  'args' => [
                    'params' => [
                      [
                        'kind' => 'param',
                        'name' => 'base_id',
                        'orig' => 'base_id',
                        'reqd' => true,
                        'type' => '`$STRING`',
                      ],
                      [
                        'kind' => 'param',
                        'name' => 'table_id',
                        'orig' => 'table_id',
                        'reqd' => true,
                        'type' => '`$STRING`',
                      ],
                    ],
                  ],
                  'kind' => 'http',
                  'method' => 'GET',
                  'orig' => '/{baseId}/{tableId}',
                  'rename' => [
                    'param' => [
                      'baseId' => 'base_id',
                      'tableId' => 'table_id',
                    ],
                  ],
                  'segments' => [
                    [
                      'var' => 'base_id',
                    ],
                    [
                      'var' => 'table_id',
                    ],
                  ],
                  'select' => [
                    'exist' => [
                      'base_id',
                      'table_id',
                    ],
                  ],
                  'transform' => [
                    'req' => '`reqdata`',
                    'res' => '`body.records`',
                  ],
                  'parts' => [
                    '{base_id}',
                    '{table_id}',
                  ],
                ],
              ],
            ],
          ],
          'relations' => [
            'ancestors' => [],
          ],
        ],
        'table' => [
          'fields' => [
            [
              'name' => 'description',
              'type' => '`$STRING`',
            ],
            [
              'name' => 'id',
              'type' => '`$STRING`',
            ],
            [
              'name' => 'name',
              'type' => '`$STRING`',
            ],
            [
              'name' => 'primaryFieldId',
              'type' => '`$STRING`',
            ],
          ],
          'id' => [
            'field' => 'id',
            'name' => 'id',
          ],
          'name' => 'table',
          'op' => [
            'create' => [
              'input' => 'data',
              'name' => 'create',
              'points' => [
                [
                  'args' => [
                    'params' => [
                      [
                        'kind' => 'param',
                        'name' => 'base_id',
                        'orig' => 'base_id',
                        'reqd' => true,
                        'type' => '`$STRING`',
                      ],
                    ],
                  ],
                  'kind' => 'http',
                  'method' => 'POST',
                  'orig' => '/meta/bases/{baseId}/tables',
                  'rename' => [
                    'param' => [
                      'baseId' => 'base_id',
                    ],
                  ],
                  'segments' => [
                    [
                      'lit' => 'meta',
                    ],
                    [
                      'lit' => 'bases',
                    ],
                    [
                      'var' => 'base_id',
                    ],
                    [
                      'lit' => 'tables',
                    ],
                  ],
                  'select' => [
                    'exist' => [
                      'base_id',
                    ],
                  ],
                  'transform' => [
                    'req' => '`reqdata`',
                    'res' => '`body`',
                  ],
                  'parts' => [
                    'meta',
                    'bases',
                    '{base_id}',
                    'tables',
                  ],
                ],
              ],
            ],
            'list' => [
              'input' => 'data',
              'name' => 'list',
              'points' => [
                [
                  'args' => [
                    'params' => [
                      [
                        'kind' => 'param',
                        'name' => 'base_id',
                        'orig' => 'base_id',
                        'reqd' => true,
                        'type' => '`$STRING`',
                      ],
                    ],
                  ],
                  'kind' => 'http',
                  'method' => 'GET',
                  'orig' => '/meta/bases/{baseId}/tables',
                  'rename' => [
                    'param' => [
                      'baseId' => 'base_id',
                    ],
                  ],
                  'segments' => [
                    [
                      'lit' => 'meta',
                    ],
                    [
                      'lit' => 'bases',
                    ],
                    [
                      'var' => 'base_id',
                    ],
                    [
                      'lit' => 'tables',
                    ],
                  ],
                  'select' => [
                    'exist' => [
                      'base_id',
                    ],
                  ],
                  'transform' => [
                    'req' => '`reqdata`',
                    'res' => '`body.tables`',
                  ],
                  'parts' => [
                    'meta',
                    'bases',
                    '{base_id}',
                    'tables',
                  ],
                ],
              ],
            ],
          ],
          'relations' => [
            'ancestors' => [
              [
                'bas',
              ],
            ],
          ],
        ],
      ],
        ];
    }


    public static function make_feature(string $name)
    {
        require_once __DIR__ . '/features.php';
        return AirtableFeatures::make_feature($name);
    }
}
