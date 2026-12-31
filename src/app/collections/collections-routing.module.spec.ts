/**
 * Copyright since 2026 Mifos Initiative
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Route, Router, ROUTES } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { describe, expect, it } from '@jest/globals';

import { CollectionsRoutingModule } from './collections-routing.module';

@Component({ selector: 'mifosx-page-stub', template: '' })
class PageStubComponent {}

/** Reads the pages the module registers inside the shell, with their components replaced by a stub. */
function collectionsPages(): Route[] {
  TestBed.configureTestingModule({ imports: [CollectionsRoutingModule] });
  const pages = (TestBed.inject(ROUTES).flat() as Route[])
    .flatMap((shell) => shell.children ?? [])
    .flatMap((parent) => parent.children ?? []);
  TestBed.resetTestingModule();
  return pages.map(({ path, pathMatch, redirectTo }) =>
    redirectTo === undefined ? { path, component: PageStubComponent } : { path, pathMatch, redirectTo }
  );
}

describe('CollectionsRoutingModule', () => {
  it.each([
    [
      '/collections',
      '/collections/collection-sheet'
    ],
    [
      '/collections/collection-sheet',
      '/collections/collection-sheet'
    ],
    [
      '/collections/individual-collection-sheet',
      '/collections/individual-collection-sheet'
    ]
  ])('opens a page for %s', async (url, openedUrl) => {
    const children = collectionsPages();
    TestBed.configureTestingModule({ providers: [provideRouter([{ path: 'collections', children }])] });
    const harness = await RouterTestingHarness.create();

    await harness.navigateByUrl(url, PageStubComponent);

    expect(TestBed.inject(Router).url).toBe(openedUrl);
  });
});
