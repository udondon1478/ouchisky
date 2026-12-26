/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { expect, it } from 'vitest';
import type { Config } from '@/config.js';
import type { MiMeta } from '@/models/_.js';
import { UtilityService } from '@/core/UtilityService.js';
import Available from '@/server/api/endpoints/email-address/available.js';

it('checks only the format for legacy signup clients', async () => {
	const endpoint = new Available(new UtilityService({} as Config, {} as MiMeta));
	expect(await endpoint.exec({ emailAddress: 'test@example.org' }, null, null)).toEqual({ available: true, reason: null });
	expect(await endpoint.exec({ emailAddress: 'invalid' }, null, null)).toEqual({ available: false, reason: 'format' });
});
