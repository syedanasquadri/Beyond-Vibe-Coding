import React, {type ReactNode} from 'react';
import Content from '@theme-original/DocItem/Content';
import type ContentType from '@theme/DocItem/Content';
import type {WrapperProps} from '@docusaurus/types';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import InteractiveChecklist from '@site/src/components/InteractiveChecklist';

type Props = WrapperProps<typeof ContentType>;

export default function ContentWrapper(props: Props): ReactNode {
  const {metadata} = useDoc();

  if (metadata.id === 'PROGRESS-CHECKLIST') {
    return <InteractiveChecklist />;
  }

  return <Content {...props} />;
}

