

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


loadEnvLocal(__dirname + '/../../../.env.local')


describe('GetRecordEntity', async () => {

  // Per-test live pacing. Delay is read from sdk-test-control.json's
  // `test.live.delayMs`; only sleeps when AIRTABLE_TEST_LIVE=TRUE.
  afterEach(liveDelay('AIRTABLE_TEST_LIVE'))

  test('instance', async () => {
    const testsdk = AirtableSDK.test()
    const ent = testsdk.GetRecord()
    assert(null != ent)
  })


  test('basic', async (t) => {

    const live = 'TRUE' === process.env.AIRTABLE_TEST_LIVE
    for (const op of ['load']) {
      if (!live && maybeSkipControl(t, 'entityOp', 'get_record.' + op, live)) return
    }

    
    const setup = basicSetup()
    if (setup.live) {
      return runLiveEntity(setup, {"active":true,"alias":{"field":{}},"fields":{"id":{"a":true,"h":"Id","n":"id","r":false,"t":"`$STRING`","key$":"id","index$":0}},"id":{"field":"id","name":"id","parts":["base_id","table_id","record_id"],"sep":"/"},"name":"get_record","op":{"load":{"input":"data","name":"load","points":[{"a":true,"co":{"id":"GET /{baseId}/{tableId}/{recordId}","source":"openapi3","version":2},"g":{"params":[{"a":true,"k":"param","n":"base_id","or":"base_id","r":true,"t":"`$STRING`","index$":0},{"a":true,"k":"param","n":"record_id","or":"record_id","r":true,"t":"`$STRING`","index$":1},{"a":true,"k":"param","n":"table_id","or":"table_id","r":true,"t":"`$STRING`","index$":2}]},"k":"http","m":"GET","o":"/{baseId}/{tableId}/{recordId}","q":{"exist":["base_id","record_id","table_id"]},"r":{"param":{"baseId":"base_id","recordId":"record_id","tableId":"table_id"}},"s":[{"var":"base_id"},{"var":"table_id"},{"var":"record_id"}],"t":{"req":"`reqdata`","res":"`body.fields`"},"index$":0}],"key$":"load"}},"relations":{"ancestors":[]},"key$":"get_record","name__orig":"get_record","Name":"GetRecord","name_":"get_record","name-":"get-record","NAME":"GET_RECORD","index$":2}, {"active":true,"entity":"get_record","key$":"BasicGetRecordFlow","kind":"basic","name":"BasicGetRecordFlow","param":{},"step":[{"a":true,"d":{},"i":{"ref":"get_record_ref01","srcdatavar":"get_record_ref01_data","suffix":"_dt0"},"m":{"base_id":"base01","id":"get_record01","table_id":"table01"},"o":"load","s":[],"v":[{"apply":"TextFieldMark","def":{"mark":"Mark01-get_record_ref01"}}],"index$":0}]}, 'GetRecord', {"GET /{baseId}/{tableId}/{recordId}":{"protocol":"http","parameters":[{"name":"baseId","in":"path","required":true,"schema":{"type":"string"},"index$":0},{"name":"tableId","in":"path","required":true,"schema":{"type":"string"},"index$":1},{"name":"recordId","in":"path","required":true,"schema":{"type":"string"},"index$":2}]}})
    }
    const client = setup.client
    const struct = setup.struct

    const isempty = struct.isempty
    const select = struct.select

    let get_record_ref01_data = Object.values(setup.data.existing.get_record)[0] as any

    // LOAD
    const get_record_ref01_ent = client.GetRecord()
    const get_record_ref01_match_dt0: any = {}
    get_record_ref01_match_dt0.id = get_record_ref01_data.id
    const get_record_ref01_data_dt0 = (await get_record_ref01_ent.load(get_record_ref01_match_dt0)).data()
    assert(get_record_ref01_data_dt0.id === get_record_ref01_data.id)


  })
})



function basicSetup(extra?: any) {
  // TODO: fix test def options
  const options: any = {} // null

  // TODO: needs test utility to resolve path
  const entityDataFile =
    Path.resolve(__dirname, 
      '../../../../.sdk/test/entity/get_record/GetRecordTestData.json')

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
    ['get_record01','get_record02','get_record03','base01','table01'],
    {
      '`$PACK`': ['', {
        '`$KEY`': '`$COPY`',
        '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
      }]
    })

  const env = envOverride({
    'AIRTABLE_TEST_GET_RECORD_ENTID': idmap,
    'AIRTABLE_TEST_LIVE': 'FALSE',
    'AIRTABLE_TEST_EXPLAIN': 'FALSE',
    'AIRTABLE_APIKEY': '',
  })

  idmap = env['AIRTABLE_TEST_GET_RECORD_ENTID']

  const live = 'TRUE' === env.AIRTABLE_TEST_LIVE

  const transport = createLiveTransport()
  if (live) {
    const rawIds = process.env['AIRTABLE_TEST_GET_RECORD_ENTID']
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
  
