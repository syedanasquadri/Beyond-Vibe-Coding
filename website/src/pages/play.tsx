import React, {type ReactNode} from 'react';
import BrowserOnly from '@docusaurus/BrowserOnly';
import Layout from '@theme/Layout';
import useBaseUrl from '@docusaurus/useBaseUrl';

/** Progress lives in the browser, so the game is never rendered on the server. */
export default function Play(): ReactNode {
  const base = useBaseUrl('/').replace(/\/$/, '');
  return (
    <Layout title="Play" description="Build your app, one chapter at a time." noFooter>
      <BrowserOnly fallback={<div style={{minHeight: '80vh'}} />}>
        {() => {
          const Game = require('@site/src/game/Game').default;
          return <Game bookBase={base} />;
        }}
      </BrowserOnly>
    </Layout>
  );
}
