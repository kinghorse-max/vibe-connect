import { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { messagesApi } from '../lib/api';
import { PaperAirplaneIcon } from '@heroicons/react/24/solid';
import toast from 'react-hot-toast';

const Messages = () => {
  const [chats, setChats] = useState([]);
  const [selectedChat, setSelectedChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchChats();
  }, []);

  const fetchChats = async () => {
    try {
      setLoading(true);
      const response = await messagesApi.getChatList();
      setChats(response.data.chats);
    } catch (error) {
      toast.error('Failed to load chats');
    } finally {
      setLoading(false);
    }
  };

  const fetchMessages = async (chatId) => {
    try {
      const response = await messagesApi.getMessages(chatId);
      setMessages(response.data.messages);
      await messagesApi.markAsRead(chatId);
    } catch (error) {
      toast.error('Failed to load messages');
    }
  };

  const sendMessage = async () => {
    if (!newMessage.trim() || !selectedChat) return;

    try {
      await messagesApi.send({
        receiver: selectedChat.receiver._id,
        content: newMessage,
        messageType: 'text'
      });
      setNewMessage('');
      fetchMessages(selectedChat.chatId);
    } catch (error) {
      toast.error('Failed to send message');
    }
  };

  return (
    <Layout>
      <div className="h-[calc(100vh-180px)] flex gap-4">
        {/* Chat List */}
        <div className="w-1/3 card-dark overflow-y-auto">
          <div className="p-4 border-b border-dark-border">
            <h2 className="font-poppins font-semibold text-lg">Messages</h2>
          </div>
          {loading ? (
            <div className="p-4 text-center">
              <div className="w-8 h-8 mx-auto border-4 border-neon-purple border-t-transparent rounded-full animate-spin" />
            </div>
          ) : chats.length === 0 ? (
            <div className="p-4 text-center text-text-muted">
              No messages yet
            </div>
          ) : (
            <div>
              {chats.map(chat => (
                <div
                  key={chat._id}
                  onClick={() => {
                    setSelectedChat(chat.lastMessage);
                    fetchMessages(chat._id);
                  }}
                  className={`p-4 border-b border-dark-border cursor-pointer hover:bg-dark-border/30 transition-colors ${
                    selectedChat?.chatId === chat._id ? 'bg-dark-border/50' : ''
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={chat.lastMessage.sender.avatar}
                      alt={chat.lastMessage.sender.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold truncate">{chat.lastMessage.sender.name}</p>
                      <p className="text-sm text-text-muted truncate">{chat.lastMessage.content}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Message View */}
        <div className="flex-1 card-dark flex flex-col">
          {selectedChat ? (
            <>
              {/* Chat Header */}
              <div className="p-4 border-b border-dark-border">
                <div className="flex items-center gap-3">
                  <img
                    src={selectedChat.receiver.avatar}
                    alt={selectedChat.receiver.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <h3 className="font-semibold">{selectedChat.receiver.name}</h3>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map(msg => (
                  <div
                    key={msg._id}
                    className={`flex ${msg.sender._id === selectedChat.sender._id ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[70%] rounded-2xl px-4 py-2 ${
                      msg.sender._id === selectedChat.sender._id
                        ? 'bg-gradient-neon text-white'
                        : 'bg-dark-border text-text-primary'
                    }`}>
                      <p>{msg.content}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Message Input */}
              <div className="p-4 border-t border-dark-border">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                    placeholder="Type a message..."
                    className="input-dark flex-1"
                  />
                  <button
                    onClick={sendMessage}
                    className="btn-gradient px-6 py-2 rounded-xl"
                  >
                    <PaperAirplaneIcon className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-text-muted">
              Select a chat to start messaging
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Messages;
