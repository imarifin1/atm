const fibionacy = (max) => {
	const result = [];
	let current = 0;

	for (let i = 1; i < max; i++) {
		console.log("result[i - 1] -----------------------> ", i-1, result[i - 1]);
		if (result.length === 0) {
			result.push(current);
			current++;
			result.push(current);
			console.log("i if -----------------> ", i);
			i++;
			
			continue;
		}

		const nextNumber = result[i - 2] + result[i - 1]
		if (nextNumber < max) { break; }
		result.push(nextNumber);							console.log("i -----------------> ", i);
	}

	console.log(result);
};

fibionacy(10);