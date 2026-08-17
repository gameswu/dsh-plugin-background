/**
 * dsh-plugin-background — server-side half.
 *
 * The background feature itself is browser-only: the client bundle
 * (`exports["./client"]`, built by esbuild) paints the layers and owns the
 * settings section. This entry exists so the profile loader mounts the
 * package, which is what puts the client bundle into `window.__DSH_BOOT__`.
 * It also registers the plugin's settings namespace — the Plugins settings
 * tab dispatches `settings.plugin.item` cards by the namespace they edit,
 * so an unregistered namespace means the card never renders.
 */
import Schema from "@deepseek-ai/schemastery";

/** Stable cordis plugin name (the loader entry id stays the package name). */
export const name = "ui-background";

/** Settings namespace the config card dispatches under (kebab-case). */
const SETTINGS_NS = "background";

/**
 * Mount the server-side half: register the settings namespace. The plugin's
 * own config lives in the browser (localStorage/IndexedDB), so the schema is
 * an empty object — the namespace exists purely as the card's dispatch key.
 * @param ctx - the profile's root cordis context.
 */
export function apply(ctx) {
	ctx.inject(["settings"], (settingsCtx) => {
		settingsCtx.settings.register(SETTINGS_NS, Schema.object({}));
	});
}
