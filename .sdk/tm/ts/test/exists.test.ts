
import { test, describe } from 'node:test'
import { equal } from 'node:assert'


import { AirtableSDK } from '..'


describe('exists', async () => {

  test('test-mode', () => {
    const testsdk = AirtableSDK.test()
    equal(testsdk instanceof AirtableSDK, true,
      'AirtableSDK.test() must return a client synchronously')
  })

})
