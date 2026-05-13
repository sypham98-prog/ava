import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

import test from '@ava/test';

import {cleanOutput, fixture} from '../helpers/exec.js';

const sourceOrder = ['alpha', 'bravo', 'charlie', 'delta', 'echo'];

const createOrderFile = async t => {
	const directory = await fs.mkdtemp(path.join(os.tmpdir(), 'ava-randomization-'));
	t.teardown(async () => fs.rm(directory, {force: true, recursive: true}));
	return path.join(directory, 'order.txt');
};

const readOrder = async file => {
	const order = await fs.readFile(file, 'utf8');
	return order.trim().split('\n');
};

const runFixture = async (t, args) => {
	const file = await createOrderFile(t);
	await fixture(args, {env: {ORDER_FILE: file}});
	return readOrder(file);
};

test('randomizes concurrent tests with a reproducible seed', async t => {
	const first = await runFixture(t, ['--shuffle', '--seed=42', 'order.js']);
	const second = await runFixture(t, ['--shuffle', '--seed=42', 'order.js']);
	const third = await runFixture(t, ['--shuffle', '--seed=43', 'order.js']);

	t.deepEqual(first, second);
	t.notDeepEqual(first, sourceOrder);
	t.notDeepEqual(first, third);
});

test('keeps serial tests in declaration order', async t => {
	const order = await runFixture(t, ['--shuffle', '--seed=42', 'serial-order.js']);

	t.deepEqual(order, sourceOrder.slice(0, 3));
});

test('reports the generated seed', async t => {
	const file = await createOrderFile(t);
	const result = await fixture(['--shuffle', 'order.js'], {env: {ORDER_FILE: file}});

	t.regex(cleanOutput(result.stderr + result.stdout), /Random test order seed: \d+/);
});

test('rejects invalid seeds', async t => {
	const result = await t.throwsAsync(fixture(['--seed=0', 'order.js']));
	const output = cleanOutput(result.stderr + result.stdout);

	t.true(output.includes('seed') && output.includes('positive safe integer'));
});
