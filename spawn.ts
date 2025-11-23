async function main() {
	const ps = Bun.spawn(["bun", "run", "main"], {
		stdio: ["pipe", "pipe", "pipe"],
	});

	const decoder = new TextDecoder();

	(async () => {
		for await (const chunk of ps.stdout) {
			console.log("out", decoder.decode(chunk));
		}
	})();

	(async () => {
		for await (const chunk of ps.stderr) {
			console.log("err", decoder.decode(chunk));
		}
	})();

	const exitCode = await ps.exited;
	console.log("process exited with code", exitCode);
}

main();
