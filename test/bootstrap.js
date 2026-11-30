const { default: DependencyContainer } = require('gell-dependency/container');
const Store = require('gell-aws-dynamodb/mock/store');
const { compile } = require('gell-domain/type/compiler');
const { Types } = require('gell-registry/types');

const sessionQueries = require('gell-session/dynamodb/queries');

const tenant = require('../domain/tenant');
const application = require('../domain/application');

function beforeAll() {
	this.logger = console;

	this.deps = new DependencyContainer({
		logger: this.logger,
		TYPES: compile(),
	})
}

function setupContext() {
	this.deps = this.deps.branch();

	const types = new Types();
	types.register(tenant.TYPE, tenant.model);
	types.register(application.TYPE, application.model);

	const store = new Store('id', undefined, this.deps);
	store.queries.registerModule(sessionQueries);

	this.store = store;

	this.deps.define('types', types);
	this.deps.define('store', store);
}

exports.mochaHooks = {
	beforeAll: [beforeAll],
	beforeEach: [setupContext]
}
