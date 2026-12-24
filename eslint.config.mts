import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import globals from 'globals';
import { globalIgnores } from 'eslint/config';

import { commands } from 'eslint-plugin-obsidianmd/dist/lib/rules/commands/index.js';
import { settingsTab } from 'eslint-plugin-obsidianmd/dist/lib/rules/settingsTab/index.js';
import { vault } from 'eslint-plugin-obsidianmd/dist/lib/rules/vault/index.js';
import detachLeaves from 'eslint-plugin-obsidianmd/dist/lib/rules/detachLeaves.js';
import editorDropPaste from 'eslint-plugin-obsidianmd/dist/lib/rules/editorDropPaste.js';
import hardcodedConfigPath from 'eslint-plugin-obsidianmd/dist/lib/rules/hardcodedConfigPath.js';
import noForbiddenElements from 'eslint-plugin-obsidianmd/dist/lib/rules/noForbiddenElements.js';
import noGlobalThis from 'eslint-plugin-obsidianmd/dist/lib/rules/noGlobalThis.js';
import noPluginAsComponent from 'eslint-plugin-obsidianmd/dist/lib/rules/noPluginAsComponent.js';
import noSampleCode from 'eslint-plugin-obsidianmd/dist/lib/rules/noSampleCode.js';
import noStaticStylesAssignment from 'eslint-plugin-obsidianmd/dist/lib/rules/noStaticStylesAssignment.js';
import noTFileTFolderCast from 'eslint-plugin-obsidianmd/dist/lib/rules/noTFileTFolderCast.js';
import noUnsupportedApi from 'eslint-plugin-obsidianmd/dist/lib/rules/noUnsupportedApi.js';
import noViewReferencesInPlugin from 'eslint-plugin-obsidianmd/dist/lib/rules/noViewReferencesInPlugin.js';
import objectAssign from 'eslint-plugin-obsidianmd/dist/lib/rules/objectAssign.js';
import platform from 'eslint-plugin-obsidianmd/dist/lib/rules/platform.js';
import preferAbstractInputSuggest from 'eslint-plugin-obsidianmd/dist/lib/rules/preferAbstractInputSuggest.js';
import preferActiveDoc from 'eslint-plugin-obsidianmd/dist/lib/rules/preferActiveDoc.js';
import preferFileManagerTrashFile from 'eslint-plugin-obsidianmd/dist/lib/rules/preferFileManagerTrashFile.js';
import preferGetLanguage from 'eslint-plugin-obsidianmd/dist/lib/rules/preferGetLanguage.js';
import preferInstanceof from 'eslint-plugin-obsidianmd/dist/lib/rules/preferInstanceof.js';
import preferWindowTimers from 'eslint-plugin-obsidianmd/dist/lib/rules/preferWindowTimers.js';
import regexLookbehind from 'eslint-plugin-obsidianmd/dist/lib/rules/regexLookbehind.js';
import ruleCustomMessage from 'eslint-plugin-obsidianmd/dist/lib/rules/ruleCustomMessage.js';
import sampleNames from 'eslint-plugin-obsidianmd/dist/lib/rules/sampleNames.js';
import { ui } from 'eslint-plugin-obsidianmd/dist/lib/rules/ui/index.js';
import validateLicense from 'eslint-plugin-obsidianmd/dist/lib/rules/validateLicense.js';
import validateManifest from 'eslint-plugin-obsidianmd/dist/lib/rules/validateManifest.js';

const obsidianmd = {
	rules: {
		'commands/no-command-in-command-id': commands.noCommandInCommandId,
		'commands/no-command-in-command-name': commands.noCommandInCommandName,
		'commands/no-default-hotkeys': commands.noDefaultHotkeys,
		'commands/no-plugin-id-in-command-id': commands.noPluginIdInCommandId,
		'commands/no-plugin-name-in-command-name': commands.noPluginNameInCommandName,
		'settings-tab/no-manual-html-headings': settingsTab.noManualHtmlHeadings,
		'settings-tab/no-problematic-settings-headings': settingsTab.noProblematicSettingsHeadings,
		'vault/iterate': vault.iterate,
		'detach-leaves': detachLeaves,
		'editor-drop-paste': editorDropPaste,
		'hardcoded-config-path': hardcodedConfigPath,
		'no-forbidden-elements': noForbiddenElements,
		'no-global-this': noGlobalThis,
		'no-plugin-as-component': noPluginAsComponent,
		'no-sample-code': noSampleCode,
		'no-static-styles-assignment': noStaticStylesAssignment,
		'no-tfile-tfolder-cast': noTFileTFolderCast,
		'no-unsupported-api': noUnsupportedApi,
		'no-view-references-in-plugin': noViewReferencesInPlugin,
		'object-assign': objectAssign,
		platform,
		'prefer-abstract-input-suggest': preferAbstractInputSuggest,
		'prefer-active-doc': preferActiveDoc,
		'prefer-file-manager-trash-file': preferFileManagerTrashFile,
		'prefer-get-language': preferGetLanguage,
		'prefer-instanceof': preferInstanceof,
		'prefer-window-timers': preferWindowTimers,
		'regex-lookbehind': regexLookbehind,
		'rule-custom-message': ruleCustomMessage,
		'sample-names': sampleNames,
		'ui/sentence-case': ui.sentenceCase,
		'validate-license': validateLicense,
		'validate-manifest': validateManifest,
	},
};

const obsidianRules = {
	'obsidianmd/commands/no-command-in-command-id': 'error',
	'obsidianmd/commands/no-command-in-command-name': 'error',
	'obsidianmd/commands/no-default-hotkeys': 'error',
	'obsidianmd/commands/no-plugin-id-in-command-id': 'error',
	'obsidianmd/commands/no-plugin-name-in-command-name': 'error',
	'obsidianmd/settings-tab/no-manual-html-headings': 'error',
	'obsidianmd/settings-tab/no-problematic-settings-headings': 'error',
	'obsidianmd/vault/iterate': 'error',
	'obsidianmd/detach-leaves': 'error',
	'obsidianmd/editor-drop-paste': 'error',
	'obsidianmd/hardcoded-config-path': 'error',
	'obsidianmd/no-forbidden-elements': 'error',
	'obsidianmd/no-global-this': 'error',
	'obsidianmd/no-plugin-as-component': 'error',
	'obsidianmd/no-sample-code': 'error',
	'obsidianmd/no-static-styles-assignment': 'error',
	'obsidianmd/no-tfile-tfolder-cast': 'error',
	'obsidianmd/no-unsupported-api': 'error',
	'obsidianmd/no-view-references-in-plugin': 'error',
	'obsidianmd/object-assign': 'error',
	'obsidianmd/platform': 'error',
	'obsidianmd/prefer-abstract-input-suggest': 'error',
	'obsidianmd/prefer-active-doc': 'warn',
	'obsidianmd/prefer-file-manager-trash-file': 'warn',
	'obsidianmd/prefer-get-language': 'error',
	'obsidianmd/prefer-instanceof': 'error',
	'obsidianmd/prefer-window-timers': 'error',
	'obsidianmd/regex-lookbehind': 'error',
	'obsidianmd/rule-custom-message': [
		'error',
		{
			'no-console': {
				messages: {
					'Unexpected console statement. Only these console methods are allowed: warn, error, debug.':
						'Avoid unnecessary logging to console. See https://docs.obsidian.md/Plugins/Releasing/Plugin+guidelines#Avoid+unnecessary+logging+to+console',
				},
				options: [{ allow: ['warn', 'error', 'debug'] }],
			},
		},
	],
	'obsidianmd/sample-names': 'error',
	'obsidianmd/ui/sentence-case': ['error', { enforceCamelCaseLower: true }],
	'obsidianmd/validate-license': 'error',
	'obsidianmd/validate-manifest': 'error',
};

export default tseslint.config(
	globalIgnores([
		'node_modules',
		'dist',
		'tests',
		'esbuild.config.mjs',
		'version-bump.mjs',
		'versions.json',
		'main.js',
		'package.json',
		'package-lock.json',
		'tsconfig.json',
		'styles.css',
	]),
	js.configs.recommended,
	{
		files: ['src/**/*.ts', 'eslint.config.mts'],
		extends: [...tseslint.configs.recommendedTypeChecked],
		languageOptions: {
			globals: {
				...globals.browser,
			},
			parserOptions: {
				projectService: {
					allowDefaultProject: ['eslint.config.mts'],
				},
				tsconfigRootDir: import.meta.dirname,
			},
		},
		plugins: {
			obsidianmd,
		},
		rules: {
			...obsidianRules,
			'@typescript-eslint/ban-ts-comment': 'off',
			'@typescript-eslint/no-deprecated': 'error',
			'@typescript-eslint/no-explicit-any': [
				'error',
				{ fixToUnknown: true },
			],
			'@typescript-eslint/no-unused-vars': ['warn', { args: 'none' }],
			'@typescript-eslint/require-await': 'off',
			'no-alert': 'error',
			'no-console': 'off',
			'no-eval': 'error',
			'no-implied-eval': 'error',
			'no-implicit-globals': 'error',
			'prefer-const': 'off',
		},
	},
);
