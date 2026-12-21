import React from 'react';

/** Small red pill with a count. Renders nothing when there is nothing unread. */
export const UnreadBadge: React.FC<{ count: number; label?: string }> = ({ count, label = 'unread messages' }) => {
    if (count <= 0) {
        return null;
    }
    return (
        <span className='badge rounded-pill bg-danger ms-1' aria-label={`${count} ${label}`} title={`${count} ${label}`}>
            {count > 99 ? '99+' : count}
        </span>
    );
};
