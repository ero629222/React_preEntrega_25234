import React from 'react';
import styled from 'styled-components';

const StyledFooter = styled.footer`
  background: rgba(255, 255, 255, 0.95);
  border-top: 1px solid rgba(255, 255, 255, 0.5);
  padding: 1.5rem 0;
  text-align: center;
`;

function Footer() {
  return (
    <StyledFooter>
      <small className="text-secondary">
        &copy; {new Date().getFullYear()} LFC Store · Proyecto final React.
      </small>
    </StyledFooter>
  );
}

export default Footer;