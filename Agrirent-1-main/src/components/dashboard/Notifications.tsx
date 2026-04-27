import React from 'react';
import { Bell, CheckCheck, Tractor, Calendar, AlertCircle, IndianRupee, Info } from 'lucide-react';

export interface Notification {
  id: number;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'booking' | 'payment' | 'reminder' | 'info';
}

interface NotificationsProps {
  notifications: Notification[];
  onMarkAllRead: () => void;
  onMarkRead: (id: number) => void;
}

const typeConfig = {
  booking: { icon: Calendar, bg: 'bg-green-100', iconColor: 'text-[#2e7d32]' },
  payment: { icon: IndianRupee, bg: 'bg-blue-100', iconColor: 'text-blue-600' },
  reminder: { icon: AlertCircle, bg: 'bg-amber-100', iconColor: 'text-amber-600' },
  info: { icon: Info, bg: 'bg-slate-100', iconColor: 'text-slate-500' },
};

export default function Notifications({ notifications, onMarkAllRead, onMarkRead }: NotificationsProps) {
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="max-w-2xl">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center">
              <Bell className="w-5 h-5 text-[#2e7d32]" />
            </div>
            <div>
              <h2 className="text-lg font-black text-slate-900">Notifications</h2>
              <p className="text-xs text-slate-400">{unreadCount > 0 ? `${unreadCount} unread messages` : 'All caught up!'}</p>
            </div>
          </div>
          {unreadCount > 0 && (
            <button
              onClick={onMarkAllRead}
              className="flex items-center gap-2 text-sm font-bold text-[#2e7d32] hover:bg-green-50 px-4 py-2 rounded-xl transition-colors"
            >
              <CheckCheck className="w-4 h-4" />
              Mark all as read
            </button>
          )}
        </div>

        {notifications.length === 0 ? (
          <div className="py-20 text-center">
            <Bell className="w-12 h-12 text-slate-200 mx-auto mb-3" />
            <p className="font-semibold text-slate-400">No notifications yet</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-50">
            {notifications.map(notification => {
              const config = typeConfig[notification.type];
              const Icon = config.icon;
              return (
                <div
                  key={notification.id}
                  onClick={() => onMarkRead(notification.id)}
                  className={`flex items-start gap-4 px-6 py-4 cursor-pointer transition-colors hover:bg-slate-50 ${
                    !notification.read ? 'bg-green-50/30' : ''
                  }`}
                >
                  <div className={`w-10 h-10 ${config.bg} rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5`}>
                    <Icon className={`w-5 h-5 ${config.iconColor}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className={`text-sm font-bold ${notification.read ? 'text-slate-700' : 'text-slate-900'}`}>
                        {notification.title}
                      </p>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <span className="text-xs text-slate-400">{notification.time}</span>
                        {!notification.read && (
                          <span className="w-2 h-2 bg-[#4caf50] rounded-full flex-shrink-0" />
                        )}
                      </div>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{notification.message}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
