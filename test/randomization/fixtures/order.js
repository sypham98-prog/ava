import fs from 'node:fs';

import test from 'ava';

const record = title => {
	fs.appendFileSync(process.env.ORDER_FILE, `${title}
`);
};

test('alpha', t => {
	record('alpha');
	t.pass();
});

test('bravo', t => {
	record('bravo');
	t.pass();
});

test('charlie', t => {
	record('charlie');
	t.pass();
});

test('delta', t => {
	record('delta');
	t.pass();
});

test('echo', t => {
	record('echo');
	t.pass();
});
