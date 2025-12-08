import React from 'react';
import styled from 'styled-components';
import Header from './Header';
import Footer from './Footer';

const Wrapper = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

const Main = styled.main`
  flex-grow: 1;
  padding: clamp(1rem, 2vw, 2rem);
`;

function Layout({ children }) {
  return (
    <Wrapper>
      <Header />
      <Main>
        <div className="container">
          {children}
        </div>
      </Main>
      <Footer />
    </Wrapper>
  );
}

export default Layout;