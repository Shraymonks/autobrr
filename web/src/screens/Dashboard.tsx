/*
 * Copyright (c) 2021 - 2025, Ludvig Lundgren and the autobrr contributors.
 * SPDX-License-Identifier: GPL-2.0-or-later
 */

import { useQueries } from '@tanstack/react-query';
import { Stats } from './dashboard/Stats';
import { ActivityTable } from './dashboard/ActivityTable';
import {
  ReleasesStatsQueryOptions,
  ReleasesLatestQueryOptions,
} from '@/api/queries';

export const Dashboard = () => {
  const [statsQuery, latestReleasesQuery] = useQueries({
    queries: [ReleasesStatsQueryOptions(), ReleasesLatestQueryOptions()],
  });

  return (
    <main>
      <div className="my-6 max-w-(--breakpoint-xl) mx-auto pb-6 px-2 sm:px-6 lg:pb-16 lg:px-8">
        <Stats data={statsQuery.data} isLoading={statsQuery.isLoading} />
        <ActivityTable
          data={latestReleasesQuery.data}
          dataUpdatedAt={latestReleasesQuery.dataUpdatedAt}
          isLoading={latestReleasesQuery.isLoading}
        />
      </div>
    </main>
  );
};
