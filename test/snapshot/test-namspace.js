const assert = require('assert');
const _ = require('lodash');

const namespace = require('../../snapshot/namespace');
const ecosystem = require('../../domain/ecosystem');
const tenant = require('../../domain/tenant');

describe('namespace lookup snapshot', function() {
    let tenant_;

    beforeEach(async function() {
        const { types, store } = this.deps.resolve('types', 'store');

        tenant_ = types.instance(tenant.TYPE, { relativeId: 'BLUEHOUR' });

        await store.save(tenant_);
    })

    describe('effect', function() {
        beforeEach(function() {
        })
    
        it('returns namespace', async function() {
            const existing$ = await namespace.effect({
                params: {
                    type: tenant.TYPE,
                    id: tenant_.id
                },
                deps: this.deps
            });

            assert(existing$);
        })
    })
})