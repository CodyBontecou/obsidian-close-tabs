import { App, Plugin, PluginSettingTab, Setting, WorkspaceLeaf } from "obsidian";

interface CloseTabsSettings {
	autoCloseOnExit: boolean;
	keepPinnedTabs: boolean;
	startupNotePath: string;
}

const DEFAULT_SETTINGS: CloseTabsSettings = {
	autoCloseOnExit: true,
	keepPinnedTabs: false,
	startupNotePath: "",
};

export default class CloseTabsPlugin extends Plugin {
	settings: CloseTabsSettings = DEFAULT_SETTINGS;

	async onload() {
		await this.loadSettings();

		this.addCommand({
			id: "close-all-tabs-now",
			name: "Close all tabs now",
			callback: () => this.closeAllTabs(),
		});

		this.addSettingTab(new CloseTabsSettingTab(this.app, this));

		this.app.workspace.onLayoutReady(() => this.onLayoutReady());
	}

	onunload() {
		if (this.settings.autoCloseOnExit) {
			this.closeAllTabs();
		}
	}

	closeAllTabs() {
		const leaves: WorkspaceLeaf[] = [];
		this.app.workspace.iterateAllLeaves((leaf) => {
			if (leaf.view.getViewType() === "markdown") {
				leaves.push(leaf);
			}
		});

		for (const leaf of leaves) {
			if (this.settings.keepPinnedTabs && (leaf as any).pinned) {
				continue;
			}
			leaf.detach();
		}
	}

	private onLayoutReady() {
		const path = this.settings.startupNotePath.trim();
		if (!path) return;

		const file = this.app.vault.getAbstractFileByPath(path);
		if (file) {
			this.app.workspace.getLeaf(true).openFile(file as any);
		}
	}

	async loadSettings() {
		this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
	}

	async saveSettings() {
		await this.saveData(this.settings);
	}
}

class CloseTabsSettingTab extends PluginSettingTab {
	plugin: CloseTabsPlugin;

	constructor(app: App, plugin: CloseTabsPlugin) {
		super(app, plugin);
		this.plugin = plugin;
	}

	display(): void {
		const { containerEl } = this;
		containerEl.empty();

		new Setting(containerEl)
			.setName("Auto-close tabs on exit")
			.setDesc("Close all open tabs when Obsidian quits.")
			.addToggle((toggle) =>
				toggle
					.setValue(this.plugin.settings.autoCloseOnExit)
					.onChange(async (value) => {
						this.plugin.settings.autoCloseOnExit = value;
						await this.plugin.saveSettings();
					})
			);

		new Setting(containerEl)
			.setName("Keep pinned tabs")
			.setDesc("Pinned tabs will not be closed.")
			.addToggle((toggle) =>
				toggle
					.setValue(this.plugin.settings.keepPinnedTabs)
					.onChange(async (value) => {
						this.plugin.settings.keepPinnedTabs = value;
						await this.plugin.saveSettings();
					})
			);

		new Setting(containerEl)
			.setName("Startup note path")
			.setDesc(
				"Open this note when Obsidian starts (e.g. 'Daily/Today.md'). Leave blank to disable."
			)
			.addText((text) =>
				text
					.setPlaceholder("path/to/note.md")
					.setValue(this.plugin.settings.startupNotePath)
					.onChange(async (value) => {
						this.plugin.settings.startupNotePath = value;
						await this.plugin.saveSettings();
					})
			);
	}
}
