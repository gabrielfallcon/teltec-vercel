import { PropsWithChildren } from 'react';
import { HeaderTag } from '../header';
import { FooterTag } from '../footer';
import { PageLoaderTag } from '../page-loader';

function LayoutComponent({ children }: PropsWithChildren) {
  return (
    <>
      <PageLoaderTag />
      <HeaderTag />
      <div style={{ paddingTop: '100px' }}>{children}</div>
      <FooterTag />
    </>
  );
}

export default LayoutComponent;
