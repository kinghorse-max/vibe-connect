import Layout from '../components/Layout';
import { BellIcon, CheckCircleIcon, XCircleIcon } from '@heroicons/react/24/outline';

const Notifications = () => {
  // Placeholder notifications - will be replaced with real data
  const notifications = [];

  return (
    <Layout>
      <div className="space-y-6">
        <h1 className="text-3xl font-poppins font-bold">Notifications</h1>

        {notifications.length === 0 ? (
          <div className="card-dark p-12 text-center">
            <BellIcon className="w-16 h-16 text-text-muted mx-auto mb-4" />
            <p className="text-text-muted text-lg">No notifications yet</p>
            <p className="text-text-muted text-sm mt-2">
              We'll notify you when something important happens
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {notifications.map((notification, index) => (
              <div key={index} className="card-dark p-4 flex items-start gap-4">
                <div className="flex-shrink-0">
                  {notification.type === 'success' && (
                    <CheckCircleIcon className="w-8 h-8 text-green-500" />
                  )}
                  {notification.type === 'error' && (
                    <XCircleIcon className="w-8 h-8 text-neon-pink" />
                  )}
                  {notification.type === 'info' && (
                    <BellIcon className="w-8 h-8 text-neon-purple" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="font-semibold mb-1">{notification.title}</p>
                  <p className="text-sm text-text-secondary">{notification.message}</p>
                  <p className="text-xs text-text-muted mt-2">{notification.time}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Notifications;
