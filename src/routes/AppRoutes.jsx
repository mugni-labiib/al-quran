import { createBrowserRouter } from 'react-router-dom';
import App from '../App.jsx';
import HomeComp from '../pages/HomeComp.jsx'; // <--- Pastikan ini ada
import DetailSurat from '../pages/DetailSurat.jsx';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <HomeComp /> 
      },
      {
        path: 'surat/:nomor',
        element: <DetailSurat />
      }
    ]
  }
]);