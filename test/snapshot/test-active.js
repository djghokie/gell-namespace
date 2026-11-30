const assert = require('assert');
const _ = require('lodash');

const active = require('../../snapshot/active');
const ecosystem = require('../../domain/ecosystem');
const tenant = require('../../domain/tenant');

describe('active namespaces snapshot', function() {
    let store;
    let parent_;

    beforeEach(function() {
        parent_ = ecosystem.materialize();
    })

    describe.skip('api', function() {
        beforeEach(function() {
        })
    
        it('no namespaces', async function() {
            await active.api({
                deps: this.deps
            });
            
            assert.fail('should fail');
        })
    })

    describe('effect', function() {
        beforeEach(function() {
        })
    
        it('no namespaces', async function() {
            await active.effect({
                params: {
                    type: tenant.TYPE,
                },
                deps: this.deps
            });
        })
    })
})