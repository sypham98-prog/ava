const MAX_SEED = 2_147_483_646;

export const createSeed = () => Math.floor(Math.random() * MAX_SEED) + 1;

export const isSeed = value => Number.isSafeInteger(value) && value > 0 && value <= MAX_SEED;

export const shuffle = (values, seed) => {
	let state = seed % 2_147_483_647;
	if (state <= 0) {
		state += MAX_SEED;
	}

	const random = () => {
		state = state * 16_807 % 2_147_483_647;
		return (state - 1) / MAX_SEED;
	};

	const shuffled = [...values];
	for (let index = shuffled.length - 1; index > 0; index--) {
		const swapIndex = Math.floor(random() * (index + 1));
		[shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
	}

	return shuffled;
};
