

import Path from 'node:path'
import * as Fs from 'node:fs'

import { test, describe, afterEach } from 'node:test'
import assert from 'node:assert'
import { createLiveTransport } from '../../live-runner'
import { runLiveEntity } from '../../live-entity'


import { AirtableSDK, BaseFeature, stdutil } from '../../..'

import {
  envOverride,
  liveClientOptions,
  liveDelay,
  loadEnvLocal,
  makeCtrl,
  makeMatch,
  makeReqdata,
  makeStepData,
  makeValid,
  maybeSkipControl,
} from '../../utility'


// AFTER the imports on purpose: TypeScript hoists `import` above any
// statement in the emitted CommonJS, so a loader placed above them would
// run only after every imported module had already been evaluated - and
// anything reading process.env at module scope would miss these values.
loadEnvLocal(__dirname + '/../../../.env.local')


describe('CreateRecordEntity', async () => {

  // Per-test live pacing. Delay is read from sdk-test-control.json's
  // `test.live.delayMs`; only sleeps when AIRTABLE_TEST_LIVE=TRUE.
  afterEach(liveDelay('AIRTABLE_TEST_LIVE'))

  test('instance', async () => {
    const testsdk = AirtableSDK.test()
    const ent = testsdk.CreateRecord()
    assert(null != ent)
  })


  test('basic', async (t) => {

    const live = 'TRUE' === process.env.AIRTABLE_TEST_LIVE
    for (const op of ['create']) {
      if (!live && maybeSkipControl(t, 'entityOp', 'create_record.' + op, live)) return
    }

    
    const setup = basicSetup()
    if (setup.live) {
      return runLiveEntity(setup, {"active":true,"alias":{"field":{}},"fields":[{"active":true,"name":"records","req":false,"type":"`$ARRAY`","index$":0}],"name":"create_record","op":{"create":{"input":"data","name":"create","points":[{"active":true,"args":{"params":[{"active":true,"kind":"param","name":"base_id","orig":"base_id","reqd":true,"type":"`$STRING`","index$":0},{"active":true,"kind":"param","name":"table_id","orig":"table_id","reqd":true,"type":"`$STRING`","index$":1}]},"contract":{"id":"POST /{baseId}/{tableId}","json":"{\"operationId\":\"createRecords\",\"parameters\":[{\"in\":\"path\",\"name\":\"baseId\",\"required\":true,\"schema\":{\"type\":\"string\"}},{\"in\":\"path\",\"name\":\"tableId\",\"required\":true,\"schema\":{\"type\":\"string\"}}],\"protocol\":\"http\",\"requestBody\":{\"content\":{\"application/json\":{\"schema\":{\"properties\":{\"records\":{\"items\":{\"properties\":{\"createdTime\":{\"type\":\"string\"},\"fields\":{\"type\":\"object\"},\"id\":{\"type\":\"string\"}},\"type\":\"object\"},\"type\":\"array\"}},\"type\":\"object\"}}},\"required\":true},\"responses\":{\"200\":{\"content\":{\"application/json\":{\"schema\":{\"properties\":{\"records\":{\"items\":{\"properties\":{\"createdTime\":{\"type\":\"string\"},\"fields\":{\"type\":\"object\"},\"id\":{\"type\":\"string\"}},\"type\":\"object\"},\"type\":\"array\"}},\"type\":\"object\"}}},\"description\":\"ok\"}},\"security\":[{\"BearerAuth\":[]}],\"securitySchemes\":{\"BearerAuth\":{\"scheme\":\"bearer\",\"type\":\"http\"}},\"securitySource\":\"definition\"}","source":"openapi3","version":1},"kind":"http","method":"POST","orig":"/{baseId}/{tableId}","rename":{"param":{"baseId":"base_id","tableId":"table_id"}},"segments":[{"var":"base_id"},{"var":"table_id"}],"select":{"exist":["base_id","table_id"]},"transform":{"req":"`reqdata`","res":"`body`"},"index$":0}],"key$":"create"}},"relations":{"ancestors":[]},"key$":"create_record","name__orig":"create_record","Name":"CreateRecord","name_":"create_record","name-":"create-record","NAME":"CREATE_RECORD","index$":1}, {"active":true,"entity":"create_record","key$":"BasicCreateRecordFlow","kind":"basic","name":"BasicCreateRecordFlow","param":{},"step":[{"active":true,"data":{},"input":{"ref":"create_record_ref01"},"match":{"base_id":"base01","table_id":"table01"},"op":"create","spec":[],"valid":[],"index$":0}]}, 'CreateRecord')
    }
    const client = setup.client
    const struct = setup.struct

    const isempty = struct.isempty
    const select = struct.select


    // CREATE
    const create_record_ref01_ent = client.CreateRecord()
    let create_record_ref01_data = setup.data.new.create_record['create_record_ref01']
    create_record_ref01_data['base_id'] = setup.idmap['base01']
    create_record_ref01_data['table_id'] = setup.idmap['table01']

    create_record_ref01_data = (await create_record_ref01_ent.create(create_record_ref01_data)).data()
    assert(null != create_record_ref01_data)


  })
})



function basicSetup(extra?: any) {
  // TODO: fix test def options
  const options: any = {} // null

  // TODO: needs test utility to resolve path
  const entityDataFile =
    Path.resolve(__dirname, 
      '../../../../.sdk/test/entity/create_record/CreateRecordTestData.json')

  // TODO: file ready util needed?
  const entityDataSource = Fs.readFileSync(entityDataFile).toString('utf8')

  // TODO: need a xlang JSON parse utility in voxgig/struct with better error msgs
  const entityData = JSON.parse(entityDataSource)

  options.entity = entityData.existing

  let client = AirtableSDK.test(options, extra)
  const struct = client.utility().struct
  const merge = struct.merge
  const transform = struct.transform

  let idmap = transform(
    ['create_record01','create_record02','create_record03'],
    {
      '`$PACK`': ['', {
        '`$KEY`': '`$COPY`',
        '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
      }]
    })

  const env = envOverride({
    'AIRTABLE_TEST_CREATE_RECORD_ENTID': idmap,
    'AIRTABLE_TEST_LIVE': 'FALSE',
    'AIRTABLE_TEST_EXPLAIN': 'FALSE',
    'AIRTABLE_APIKEY': '',
  })

  idmap = env['AIRTABLE_TEST_CREATE_RECORD_ENTID']

  const live = 'TRUE' === env.AIRTABLE_TEST_LIVE

  const transport = createLiveTransport()
  if (live) {
    const rawIds = process.env['AIRTABLE_TEST_CREATE_RECORD_ENTID']
    idmap = rawIds && rawIds.trim() ? JSON.parse(rawIds) : {}
    if (!idmap || Array.isArray(idmap) || typeof idmap !== 'object') {
      throw new Error('Live ENTID must be a JSON object')
    }
    client = new AirtableSDK(merge([
      // FIRST, so the generated fields below win: sdk-test-control.json's
      // test.client.options adds to the live client, it does not redirect it.
      liveClientOptions(),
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
    ]))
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
  }

  return setup
}
  
