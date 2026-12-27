import React from 'react';
import { render, wait } from '@testing-library/react';
import App from './App';

describe('Monsters Rolodex', () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  afterEach(() => {
    delete global.fetch;
  });

  test('shows a loading state while monsters are being fetched', () => {
    global.fetch.mockReturnValue(new Promise(() => {}));

    const { getByRole } = render(<App />);

    expect(getByRole('status')).toHaveTextContent('Loading monsters...');
  });

  test('renders monsters after a successful response', async () => {
    global.fetch.mockResolvedValue({
      ok: true,
      json: () => Promise.resolve([
        { id: 1, name: 'Ada Lovelace', email: 'ada@example.com' }
      ])
    });

    const { getByText, queryByRole } = render(<App />);

    await wait(() => expect(getByText('Ada Lovelace')).toBeInTheDocument());

    expect(getByText('ada@example.com')).toBeInTheDocument();
    expect(queryByRole('status')).not.toBeInTheDocument();
  });

  test('shows an error when the API responds unsuccessfully', async () => {
    global.fetch.mockResolvedValue({ ok: false });

    const { getByRole } = render(<App />);

    await wait(() => expect(getByRole('alert')).toBeInTheDocument());
    expect(getByRole('alert')).toHaveTextContent('Unable to load monsters');
  });

  test('shows an error when the network request fails', async () => {
    global.fetch.mockRejectedValue(new Error('Network unavailable'));

    const { getByRole } = render(<App />);

    await wait(() => expect(getByRole('alert')).toBeInTheDocument());
    expect(getByRole('alert')).toHaveTextContent('Unable to load monsters');
  });
});
