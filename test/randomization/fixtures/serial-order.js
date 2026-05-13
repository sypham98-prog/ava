import fs from 'node:fs';

import test from 'ava';

const record = title => {
	fs.appendFileSync(process.env.ORDER_FILE, `${title}
`);
};

test.serial('alpha', t => {
	record('alpha');
	t.pass();
});

test.serial('bravo', t => {
	record('bravo');
	t.pass();
});

test.serial('charlie', t => {
	record('charlie');
	t.pass();
});
