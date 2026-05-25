import React, { useState, useEffect } from 'react';
import { BackendService } from '../services/backendService';
import { Notification } from '../types';
import { Bell, BellOff, CheckCircle2, AlertCircle, Info, X, ExternalLink } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { th } from 'date-fns/locale';

export default function NotificationCenter() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  const fetchNotifications = async () => {
    const currentUser = BackendService.getCurrentUser();
    if (!currentUser) return;

    try {
      const notifs = await BackendService.getNotifications();
      setNotifications(notifs);
      setUnreadCount(notifs.filter(n => !n.read).length);
    } catch (err) {
      console.error('Failed to fetch notifications:', err);
    }
  };

  useEffect(() => {
    fetchNotifications();
    // Poll for notifications every 30 seconds
    const interval = setInterval(fetchNotifications, 30000);
    return () => clearInterval(interval);
  }, []);

  const markAsRead = async (id: string) => {
    await BackendService.markNotificationRead(id);
    fetchNotifications();
  };

  const markAllAsRead = async () => {
    const unread = notifications.filter(n => !n.read);
    for (const n of unread) {
      await BackendService.markNotificationRead(n.id);
    }
    fetchNotifications();
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'success': return <CheckCircle2 className="text-emerald-500" size={18} />;
      case 'warning': return <AlertCircle className="text-amber-500" size={18} />;
      case 'error': return <AlertCircle className="text-red-500" size={18} />;
      default: return <Info className="text-blue-500" size={18} />;
    }
  };

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="relative rounded-full p-2 text-stone-400 hover:bg-stone-50 hover:text-stone-600 transition-all"
      >
        <Bell size={20} />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-40 bg-transparent" 
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 mt-2 z-50 w-80 overflow-hidden rounded-2xl bg-white shadow-2xl border border-stone-100 animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="flex items-center justify-between border-b border-stone-100 bg-stone-50/50 px-4 py-3">
              <h3 className="text-sm font-bold text-stone-900">การแจ้งเตือน</h3>
              {unreadCount > 0 && (
                <button 
                  onClick={markAllAsRead}
                  className="text-[10px] font-semibold text-emerald-600 hover:text-emerald-700"
                >
                  อ่านทั้งหมด
                </button>
              )}
            </div>

            <div className="max-h-96 overflow-y-auto">
              {notifications.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-stone-400">
                  <BellOff size={32} className="mb-2 opacity-20" />
                  <p className="text-xs">ไม่มีการแจ้งเตือน</p>
                </div>
              ) : (
                notifications.map((n) => (
                  <div 
                    key={n.id}
                    onClick={() => markAsRead(n.id)}
                    className={`flex gap-3 border-b border-stone-50 p-4 transition-colors hover:bg-stone-50 cursor-pointer ${!n.read ? 'bg-emerald-50/30' : ''}`}
                  >
                    <div className="mt-0.5">{getIcon(n.type)}</div>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <p className={`text-xs font-bold ${!n.read ? 'text-stone-900' : 'text-stone-600'}`}>
                          {n.title}
                        </p>
                        <span className="text-[10px] text-stone-400">
                          {formatDistanceToNow(new Date(n.createdAt), { addSuffix: true, locale: th })}
                        </span>
                      </div>
                      <p className="text-[11px] leading-relaxed text-stone-500">
                        {n.message}
                      </p>
                      {n.link && (
                        <a 
                          href={n.link}
                          className="mt-1 flex items-center gap-1 text-[10px] font-semibold text-emerald-600"
                        >
                          <ExternalLink size={10} />
                          ดูรายละเอียด
                        </a>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
