import { createBrowserRouter } from 'react-router-dom';
import { AppLayout } from '../AppLayout/AppLayout';
import { HeartPatchNote } from '../components/HeartPatchNote/HeartPatchNote';
import { Notification } from '../components/Notifications/Notification';    

export const router = createBrowserRouter([
    {
        path: '/',
        element: <AppLayout />,
        children: [
            {
                path: `/new-heart-patch-note`,
                element: <HeartPatchNote />,
            }, 
            {
                path: `/notification`,
                element: <Notification />,
            }
        ],
    },
])


