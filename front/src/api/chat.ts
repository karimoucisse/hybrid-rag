const stream = async (query: string) => {
	try {
		const response = await fetch(`${import.meta.env.VITE_API_URL}/chat`, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify({ query }),
		});
		if (!response.ok) {
			throw new Error(`HTTP error! status: ${response.status}`);
		}
		const reader = response.body?.getReader();
		const decoder = new TextDecoder("utf-8");
		let done = false;
		while (!done) {
			const { value, done: doneReading } = await reader!.read();
			done = doneReading;
			const chunkValue = decoder.decode(value);
			console.log(chunkValue);
		}
	}catch (error) {
		console.error("Error streaming response:", error);
	}
}
