import NextLink from 'next/link';
import type { ComponentProps } from 'react';

// A single directory exposes hundreds of links. Fetching their RSC payloads on
// scroll can exhaust the same request allowance used by navigation and forms.
export default function SiteLink(props: ComponentProps<typeof NextLink>) {
  return <NextLink {...props} prefetch={false} />;
}
