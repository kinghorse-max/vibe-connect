import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  HomeIcon, 
  MagnifyingGlassIcon, 
  PlusCircleIcon, 
  BellIcon, 
  UserCircleIcon,
  ChatBubbleLeftIcon,
  Squares2X2Icon
} from '@heroicons/react/24/outline';
import { 
  HomeIcon as HomeIconSolid,
  MagnifyingGlassIcon as SearchIconSolid,
  BellIcon as BellIconSolid,
  UserCircleIcon as UserIconSolid,
  ChatBubbleLeftIcon as ChatIconSolid,
  Squares2X2Icon as DashboardIconSolid
} from '@heroicons/react/24/solid';
import { useAuthStore } from '../store/authStore';

const Layout = ({ children }) => {
  const location = useLocation();
  const { user } = useAuthStore();
  const isSubject = user?.userType === 'subject';
  const isAdmin = user?.isAdmin || user?.userType === 'admin';

  const userNavItems = [
    { name: 'Home', path: '/', icon: HomeIcon, iconSolid: HomeIconSolid },
    { name: 'Search', path: '/search', icon: MagnifyingGlassIcon, iconSolid: SearchIconSolid },
    { name: 'Messages', path: '/messages', icon: ChatBubbleLeftIcon, iconSolid: ChatIconSolid },
    { name: 'Notifications', path: '/notifications', icon: BellIcon, iconSolid: BellIconSolid },
    { name: 'Profile', path: '/profile', icon: UserCircleIcon, iconSolid: UserIconSolid },
  ];

  const subjectNavItems = [
    { name: 'Dashboard', path: '/dashboard', icon: Squares2X2Icon, iconSolid: DashboardIconSolid },
    { name: 'Bookings', path: '/manage-bookings', icon: BellIcon, iconSolid: BellIconSolid },
    { name: 'Messages', path: '/messages', icon: ChatBubbleLeftIcon, iconSolid: ChatIconSolid },
    { name: 'Profile', path: '/profile', icon: UserCircleIcon, iconSolid: UserIconSolid },
  ];

  const adminNavItems = [
    { name: 'Admin', path: '/admin', icon: Squares2X2Icon, iconSolid: DashboardIconSolid },
    { name: 'Users', path: '/admin/users', icon: UserCircleIcon, iconSolid: UserIconSolid },
    { name: 'Messages', path: '/messages', icon: ChatBubbleLeftIcon, iconSolid: ChatIconSolid },
    { name: 'Profile', path: '/profile', icon: UserCircleIcon, iconSolid: UserIconSolid },
  ];

  const navItems = isAdmin ? adminNavItems : (isSubject ? subjectNavItems : userNavItems);

  return (
    <div className="min-h-screen bg-dark-bg pb-20">
      {/* Top Header */}
      <header className="sticky top-0 z-50 bg-dark-card border-b border-dark-border px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <motion.h1 
            className="text-2xl font-poppins font-bold bg-gradient-neon bg-clip-text text-transparent"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            vibe connect
          </motion.h1>
          <div className="flex items-center gap-4">
            {isAdmin && (
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link 
                  to="/admin" 
                  className="px-3 py-1 rounded-full bg-gradient-neon text-white text-sm font-semibold"
                >
                  Admin
                </Link>
              </motion.div>
            )}
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link to="/messages">
                <ChatBubbleLeftIcon className="w-6 h-6 text-text-secondary hover:text-neon-purple transition-colors" />
              </Link>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.1, rotate: -5 }}
              whileTap={{ scale: 0.95 }}
              animate={{ rotate: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 5 }}
            >
              <Link to="/notifications">
                <BellIcon className="w-6 h-6 text-text-secondary hover:text-neon-purple transition-colors" />
              </Link>
            </motion.div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-dark-card border-t border-dark-border z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-around py-2">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              const Icon = isActive ? item.iconSolid : item.icon;

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className="flex flex-col items-center gap-1 py-2 px-3 min-w-[60px]"
                >
                  <motion.div
                    whileHover={{ scale: 1.15, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    animate={isActive ? { y: [0, -3, 0] } : {}}
                    transition={{ duration: 0.5 }}
                  >
                    <Icon 
                      className={`w-6 h-6 transition-all ${
                        isActive 
                          ? 'text-neon-purple scale-110' 
                          : 'text-text-muted hover:text-text-secondary'
                      }`}
                    />
                  </motion.div>
                  <span 
                    className={`text-xs font-medium ${
                      isActive ? 'text-neon-purple' : 'text-text-muted'
                    }`}
                  >
                    {item.name}
                  </span>
                </Link>
              );
            })}
            {isSubject && (
              <Link
                to="/create-post"
                className="flex flex-col items-center gap-1 py-2 px-3"
              >
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <PlusCircleIcon className="w-6 h-6 text-neon-pink" />
                </motion.div>
                <span className="text-xs font-medium text-neon-pink">Add</span>
              </Link>
            )}
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Layout;
