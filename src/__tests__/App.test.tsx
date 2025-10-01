import '@testing-library/jest-dom';
import { render } from '@testing-library/react';
import App from '../renderer/App';
import { ToastContainer } from 'react-toastify';

describe('App', () => {
  it('should render', () => {
    expect(render(
      <>
        <App />
        <ToastContainer />
      </>
    )).toBeTruthy();
  });
});
