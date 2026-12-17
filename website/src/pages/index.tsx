import React, {type ReactNode} from 'react';
import Layout from '@theme/Layout';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Landing from '@site/src/game/Landing';

export default function Home(): ReactNode {
  const base = useBaseUrl('/').replace(/\/$/, '');
  return (
    <Layout
      title="Build your first real app"
      description="A free game that takes you from an idea to a live app in nine short chapters, with AI as your helper and you in charge."
    >
      <Landing playHref={`${base}/play`} bookBase={base} />
    </Layout>
  );
}
