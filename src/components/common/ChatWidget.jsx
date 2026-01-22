import React, { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const ChatWidget = () => {
    const { chatOpen, setChatOpen, messages, setMessages } = useApp();
    const [inputMessage, setInputMessage] = useState('');

    const sendMessage = () => {
        if (inputMessage.trim()) {
            const newMessage = {
                id: Date.now(),
                text: inputMessage,
                sender: 'user',
                time: new Date().toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' })
            };
            setMessages([...messages, newMessage]);
            setInputMessage('');

            setTimeout(() => {
                const autoResponse = {
                    id: Date.now() + 1,
                    text: '¡Gracias por tu mensaje! Un representante te responderá pronto. ¿En qué más puedo ayudarte?',
                    sender: 'support',
                    time: new Date().toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' })
                };
                setMessages(prev => [...prev, autoResponse]);
            }, 1000);
        }
    };

    return (
        <>
            {!chatOpen && (
                <button
                    onClick={() => setChatOpen(true)}
                    className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-r from-cyan-400 to-teal-400 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform z-50 animate-bounce"
                >
                    <MessageCircle className="w-8 h-8 text-gray-900" />
                </button>
            )}

            {chatOpen && (
                <div className="fixed bottom-6 right-6 w-96 h-[500px] bg-gray-800 rounded-2xl shadow-2xl border border-gray-700 flex flex-col z-50">
                    <div className="bg-gradient-to-r from-cyan-500 to-teal-500 p-4 rounded-t-2xl flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                                <MessageCircle className="w-6 h-6 text-cyan-500" />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900">Soporte WASH ME</h3>
                                <p className="text-xs text-gray-800">Siempre disponible</p>
                            </div>
                        </div>
                        <button onClick={() => setChatOpen(false)} className="hover:bg-white/20 p-1 rounded">
                            <X className="w-5 h-5 text-gray-900" />
                        </button>
                    </div>

                    <div className="flex-1 overflow-y-auto p-4 space-y-4">
                        {messages.length === 0 && (
                            <div className="text-center text-gray-400 py-8">
                                <MessageCircle className="w-12 h-12 mx-auto mb-3 opacity-50" />
                                <p className="text-sm">¡Hola! ¿En qué podemos ayudarte?</p>
                            </div>
                        )}
                        {messages.map((msg) => (
                            <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[80%] rounded-2xl p-3 ${msg.sender === 'user'
                                        ? 'bg-gradient-to-r from-cyan-400 to-teal-400 text-gray-900'
                                        : 'bg-gray-700 text-white'
                                    }`}>
                                    <p className="text-sm">{msg.text}</p>
                                    <p className={`text-xs mt-1 ${msg.sender === 'user' ? 'text-gray-800' : 'text-gray-400'}`}>
                                        {msg.time}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="p-4 border-t border-gray-700">
                        <div className="flex gap-2">
                            <input
                                type="text"
                                value={inputMessage}
                                onChange={(e) => setInputMessage(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                                placeholder="Escribe un mensaje..."
                                className="flex-1 bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white text-sm focus:outline-none focus:border-cyan-400"
                            />
                            <button
                                onClick={sendMessage}
                                className="bg-gradient-to-r from-cyan-400 to-teal-400 p-2 rounded-lg hover:scale-105 transition"
                            >
                                <Send className="w-5 h-5 text-gray-900" />
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default ChatWidget;
