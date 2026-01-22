import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [currentBooking, setCurrentBooking] = useState(null);
    const [points, setPoints] = useState(0);
    const [notifications, setNotifications] = useState([]);
    const [chatOpen, setChatOpen] = useState(false);
    const [messages, setMessages] = useState([]);

    return (
        <AppContext.Provider value={{
            user, setUser, currentBooking, setCurrentBooking, points, setPoints,
            notifications, setNotifications, chatOpen, setChatOpen, messages, setMessages
        }}>
            {children}
        </AppContext.Provider>
    );
};

export const useApp = () => useContext(AppContext);
