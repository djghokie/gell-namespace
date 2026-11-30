const assert = require('assert');
const _ = require('lodash');

const create = require('../../action/create');
const ecosystem = require('../../domain/ecosystem');
const application = require('../../domain/application');

describe('namespace create action', function() {
    let store;
    let parent_;

    beforeEach(function() {
        store = this.deps.resolveSingle('store');
    })

    beforeEach(function() {
        parent_ = ecosystem.materialize({
            id: 'TEST'
        });
    })

    describe('effect', function() {
        beforeEach(function() {
        })
    
        it('saves namespace', async function() {
            const $txn = store.write();

            await create.effect({
                params: {
                    relativeId: 'MYAPP'
                },
                context: {
                    type: application.TYPE,
                    parent_,
                    $txn
                },
                deps: this.deps
            });

            await $txn.return().value;

            // console.debug('#####', store.snapshot());

            const [application$] = store.select({ type: application.TYPE });

            assert.strictEqual(application$.type, 'NAMESPACE#APPLICATION');
            assert.strictEqual(application$.id, 'TEST:MYAPP');
        })
    })

})
