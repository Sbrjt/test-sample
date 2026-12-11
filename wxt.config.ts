// import { globSync } from 'glob'
// import { unlinkSync } from 'node:fs'
// import { join } from 'node:path'
import CleanBuild from 'vite-plugin-clean-build'
import { defineConfig } from 'wxt'

export default defineConfig({
	modules: ['@wxt-dev/module-react'],

	vite: () => {
		return {
			plugins: [
				CleanBuild({ patterns: ['assets/worker-*.js'] }),

				/* {
					name: 'remove-pyright-worker',
					writeBundle(options, bundle) {
						const dir = options.dir!

						const [file] = globSync('assets/worker-*.js', {
							cwd: dir,
							posix: true,
						})

						if (file) {
							unlinkSync(join(dir, file))
							delete bundle[file]
						}
					},
				}, */
			],
		}
	},
})
