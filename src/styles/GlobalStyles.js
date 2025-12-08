import { createGlobalStyle } from 'styled-components';

const GlobalStyles = createGlobalStyle`
  :root {
    color-scheme: light;
    --brand-primary: #a1c4fd;
    --brand-secondary: #c2e9fb;
    --brand-dark: #1d3557;
    --brand-accent: #ff7f50;
    --brand-success: #2ec4b6;
    --brand-danger: #ff6b6b;
    scroll-behavior: smooth;
  }

  * {
    box-sizing: border-box;
  }

  body {
    margin: 0;
    font-family: 'Poppins', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    background: linear-gradient(135deg, var(--brand-primary), var(--brand-secondary));
    min-height: 100vh;
    color: #1f1f1f;
  }

  a {
    text-decoration: none;
  }

  button:focus-visible,
  a:focus-visible {
    outline: 3px dashed var(--brand-accent);
    outline-offset: 2px;
  }
`;

export default GlobalStyles;
