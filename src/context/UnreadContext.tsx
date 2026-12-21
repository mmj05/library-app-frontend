import React, { createContext, useCallback, useContext, useEffect, useState, ReactNode } from 'react';
import { useAuth } from './AuthContext';
import { apiService } from '../lib/apiService';

const POLL_INTERVAL_MS = 30000;

interface UnreadContextType {
    /** Admin responses the signed-in user has not seen yet. */
    userUnread: number;
    /** User questions no admin has looked at yet (always 0 for non-admins). */
    adminUnread: number;
    refreshUnread: () => Promise<void>;
}

const UnreadContext = createContext<UnreadContextType>({
    userUnread: 0,
    adminUnread: 0,
    refreshUnread: async () => {},
});

export const useUnread = () => useContext(UnreadContext);

export const UnreadProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const { authState } = useAuth();
    const [userUnread, setUserUnread] = useState(0);
    const [adminUnread, setAdminUnread] = useState(0);

    const isSignedIn = authState.isAuthenticated && !!authState.user;
    const isAdmin = authState.user?.role === 'ADMIN';

    const refreshUnread = useCallback(async () => {
        if (!isSignedIn) {
            setUserUnread(0);
            setAdminUnread(0);
            return;
        }
        try {
            const mine = await apiService.getUnreadMessageCount();
            setUserUnread(mine.count);
        } catch {
            // A failed badge refresh must never break the page; keep the old value.
        }
        if (isAdmin) {
            try {
                const admin = await apiService.getAdminUnreadMessageCount();
                setAdminUnread(admin.count);
            } catch {
                // same as above
            }
        } else {
            setAdminUnread(0);
        }
    }, [isSignedIn, isAdmin]);

    useEffect(() => {
        refreshUnread();
        if (!isSignedIn) {
            return;
        }
        const timer = window.setInterval(refreshUnread, POLL_INTERVAL_MS);
        const onFocus = () => {
            refreshUnread();
        };
        window.addEventListener('focus', onFocus);
        return () => {
            window.clearInterval(timer);
            window.removeEventListener('focus', onFocus);
        };
    }, [isSignedIn, refreshUnread]);

    return (
        <UnreadContext.Provider value={{ userUnread, adminUnread, refreshUnread }}>
            {children}
        </UnreadContext.Provider>
    );
};
