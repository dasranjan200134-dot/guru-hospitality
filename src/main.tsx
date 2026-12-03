import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const mountNode =
  document.getElementById('guru-hospitality-root') ?? document.getElementById('root');

if (mountNode) {
  createRoot(mountNode).render(<App />);
}
