// Copyright (c) 2026 llm-workbench contributors
// SPDX-License-Identifier: MIT

/** @type {import('@commitlint/types').UserConfig} */
export default {
  extends: ['@commitlint/config-conventional'],
  ignores: [
    (message) => message.includes('Signed-off-by: dependabot[bot] <support@github.com>'),
  ],
  rules: {
    'body-max-line-length': [0],
    // Allow `merge:` for conflict-resolution commits on PR branches (see CI commitlint job).
    'type-enum': [
      2,
      'always',
      [
        'build',
        'chore',
        'ci',
        'docs',
        'feat',
        'fix',
        'merge',
        'perf',
        'refactor',
        'revert',
        'style',
        'test',
      ],
    ],
  },
}
