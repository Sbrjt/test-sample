import { MonacoPyrightProvider } from 'monaco-pyright-lsp'

export async function wirePyrightModel() {
	await createProvider()
	console.log('pyright init')
}

async function createProvider() {
	const worker = await fetchPyrightWorker()
	const provider = new MonacoPyrightProvider(worker)
	return provider
}

async function fetchPyrightWorker() {
	const res = await fetch(
		'https://cdn.jsdelivr.net/npm/monaco-pyright-lsp/dist/worker.js',
	)
	const source = await res.blob()
	return URL.createObjectURL(new Blob([source], { type: 'text/javascript' }))
}
