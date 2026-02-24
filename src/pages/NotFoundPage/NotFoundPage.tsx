import type { FC } from 'react';
import { Link } from 'react-router-dom';

export const NotFoundPage: FC = () => {
  return (
    <>
      <h2>404 PAGE</h2>
      <Link to="/">Go to catalog</Link>
    </>
  );
};
