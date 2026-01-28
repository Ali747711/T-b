import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/router';
import ScrollableFeed from 'react-scrollable-feed';
import { Avatar, Box, Stack, IconButton, Typography } from '@mui/material';
import { styled, keyframes } from '@mui/material/styles';

// Icons
import SendIcon from '@mui/icons-material/Send';
import CloseIcon from '@mui/icons-material/Close';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';

// Loyihangizdagi RippleBadge (agar bo'lmasa, pastda oddiy Badge ishlatilgan)
import { RippleBadge } from '../../scss/MaterialTheme/styled'; 

// ==========================================================
// 🎨 ANIMATIONS & STYLES
// ==========================================================

const popup = keyframes`
  0% { transform: scale(0.5); opacity: 0; transform-origin: bottom right; }
  100% { transform: scale(1); opacity: 1; transform-origin: bottom right; }
`;

const THEME_COLOR = '#1CA8CB'; // Turmet Theme Color
const HEADER_COLOR = '#0A1F24'; // Turmet Dark Color

// 1. Asosiy Tugma (Floating Button)
const ChatButton = styled('button')(({ theme }) => ({
    position: 'fixed',
    bottom: '30px',
    right: '30px',
    width: '60px',
    height: '60px',
    borderRadius: '50%',
    border: 'none',
    backgroundColor: THEME_COLOR,
    color: '#fff',
    boxShadow: '0 8px 25px rgba(28, 168, 203, 0.4)',
    cursor: 'pointer',
    zIndex: 1400,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
    '&:hover': {
        transform: 'scale(1.1)',
        backgroundColor: HEADER_COLOR,
    },
    '& svg': {
        fontSize: '28px',
    }
}));

// 2. Chat Oynasi (Frame)
const ChatFrame = styled(Box)(({ theme }) => ({
    position: 'fixed',
    bottom: '100px',
    right: '30px',
    width: '380px',
    height: '550px',
    backgroundColor: '#fff',
    borderRadius: '20px',
    boxShadow: '0 20px 50px rgba(0,0,0,0.15)',
    zIndex: 1400,
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    animation: `${popup} 0.4s cubic-bezier(0.19, 1, 0.22, 1) forwards`,
    border: '1px solid #f0f0f0',

    [theme.breakpoints.down('sm')]: {
        width: '90%',
        right: '5%',
        height: '80vh',
    }
}));

// 3. Header
const ChatHeader = styled(Box)(({ theme }) => ({
    backgroundColor: THEME_COLOR,
    padding: '20px',
    color: '#e0d4d4ff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
}));

// 4. Message Bubble
const MessageBubble = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'isOwn',
})<{ isOwn?: boolean }>(({ theme, isOwn }) => ({
    maxWidth: '80%',
    padding: '12px 18px',
    borderRadius: '16px',
    fontSize: '14px',
    lineHeight: 1.5,
    position: 'relative',
    marginBottom: '12px',
    wordWrap: 'break-word',
    fontFamily: '"Manrope", sans-serif',

    // O'zim yozgan xabar (O'ng)
    ...(isOwn && {
        backgroundColor: THEME_COLOR,
        color: '#fff',
        borderBottomRightRadius: '2px',
        marginLeft: 'auto',
        boxShadow: '0 4px 15px rgba(28, 168, 203, 0.2)',
    }),

    // Boshqalar yozgan xabar (Chap)
    ...(!isOwn && {
        backgroundColor: '#F4F6F8',
        color: '#333',
        borderTopLeftRadius: '2px',
        marginRight: 'auto',
    }),
}));

// 5. Input Area
const InputArea = styled(Box)(({ theme }) => ({
    padding: '15px 20px',
    borderTop: '1px solid #f0f0f0',
    backgroundColor: '#399eb9ff',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
}));

const StyledInput = styled('input')({
    flex: 1,
    border: 'none',
    backgroundColor: '#F4F6F8',
    borderRadius: '50px',
    padding: '14px 20px',
    outline: 'none',
    fontSize: '15px',
    color: '#1e1e1eff',
    fontFamily: '"Manrope", sans-serif',
    transition: '0.3s',
    '&::placeholder': { color: '#999' },
    '&:focus': {
        backgroundColor: '#fff',
        boxShadow: '0 0 0 2px rgba(28, 168, 203, 0.1) inset',
    }
});

const SendButton = styled(IconButton)(({ theme }) => ({
    backgroundColor: THEME_COLOR,
    color: '#fff',
    width: '45px',
    height: '45px',
    transition: '0.3s',
    '&:hover': {
        backgroundColor: HEADER_COLOR,
        transform: 'rotate(-10deg)',
    },
}));

// ==========================================================
// COMPONENT
// ==========================================================

const Chat = () => {
    const chatContentRef = useRef<HTMLDivElement>(null);
    const textInput = useRef<HTMLInputElement>(null);
    const [message, setMessage] = useState<string>('');
    const [open, setOpen] = useState(false);
    const [showButton, setShowButton] = useState(false);
    const router = useRouter();

    /** LIFECYCLES **/
    useEffect(() => {
        const timeoutId = setTimeout(() => setShowButton(true), 1000);
        return () => clearTimeout(timeoutId);
    }, []);

    useEffect(() => {
        // Sahifa o'zgarganda chatni yopish (ixtiyoriy)
        // setOpen(false);
    }, [router.pathname]);

    /** HANDLERS **/
    const handleOpenChat = () => setOpen((prev) => !prev);

    const handleSendMessage = useCallback(() => {
        if (!message.trim()) return;
        // Xabar yuborish logikasi (Socket emit)
        console.log("Message sent:", message);
        setMessage('');
        if (textInput.current) textInput.current.value = '';
    }, [message]);

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') handleSendMessage();
    };

    if (!showButton) return null;

    return (
        <Box>
            {/* --- CHAT WINDOW --- */}
            {open && (
                <ChatFrame>
                    
                    {/* Header */}
                    <ChatHeader>
                        <Stack direction="row" alignItems="center" spacing={2}>
                            {/* Agar RippleBadge yo'q bo'lsa, oddiy Box yoki Badge ishlating */}
                            <RippleBadge
                                overlap="circular"
                                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                                variant="dot"
                            >
                                <Avatar sx={{ bgcolor: '#eee6e6ff', color: THEME_COLOR }}>
                                    <SupportAgentIcon />
                                </Avatar>
                            </RippleBadge>
                            <Box>
                                <Typography variant="subtitle1" fontWeight={700} fontFamily='"Manrope", sans-serif'>
                                    Tripifly Support
                                </Typography>
                                <Typography variant="caption" sx={{ opacity: 0.9 }}>
                                    We usually reply in minutes
                                </Typography>
                            </Box>
                        </Stack>
                        <IconButton onClick={handleOpenChat} size="small" sx={{ color: '#fff', '&:hover': { bgcolor: 'rgba(255,255,255,0.2)' } }}>
                            <CloseIcon fontSize="small" />
                        </IconButton>
                    </ChatHeader>

                    {/* Messages Body */}
                    <Box 
                        sx={{ 
                            flex: 1, 
                            bgcolor: '#1c5767ff', 
                            p: 2, 
                            overflowY: 'auto',
                            backgroundImage: 'url(/img/pattern/chat-bg-pattern.png)', // Pattern bo'lsa chiroyli chiqadi
                            backgroundSize: '300px',
                            backgroundBlendMode: 'soft-light'
                        }}
                        ref={chatContentRef}
                    >
                        <ScrollableFeed>
                            <Stack spacing={1} pb={1}>
                                {/* Date Divider */}
                                <Box display="flex" justifyContent="center" mb={2} mt={1}>
                                    <Typography variant="caption" sx={{ color: '#999', bgcolor: '#f5f5f5', px: 2, py: 0.5, borderRadius: 10, fontSize: '11px' }}>
                                        Today
                                    </Typography>
                                </Box>

                                {/* Admin Message */}
                                <Box display="flex" gap={1.5} alignItems="flex-end">
                                    <Avatar src="/img/logo/favicon.svg" sx={{ width: 28, height: 28, bgcolor: '#f0f0f0', p: 0.5 }} />
                                    <MessageBubble isOwn={false}>
                                        Hello! 👋 Welcome to Tripifly. <br/> How can we help you plan your next trip?
                                    </MessageBubble>
                                </Box>

                                {/* User Message (Example) */}
                                <Box display="flex" justifyContent="flex-end">
                                    <MessageBubble isOwn={true}>
                                        Hi! I want to know about Uzbekistan tours.
                                    </MessageBubble>
                                </Box>
                            </Stack>
                        </ScrollableFeed>
                    </Box>

                    {/* Footer Input */}
                    <InputArea>
                        <StyledInput
                            ref={textInput}
                            type="text"
                            placeholder="Write a message..."
                            onChange={(e) => setMessage(e.target.value)}
                            onKeyDown={handleKeyDown}
                        />
                        <SendButton onClick={handleSendMessage} size="small">
                            <SendIcon fontSize="small" sx={{ ml: 0.5 }} />
                        </SendButton>
                    </InputArea>

                </ChatFrame>
            )}

            {/* --- TOGGLE BUTTON --- */}
            <ChatButton onClick={handleOpenChat}>
                {open ? <CloseIcon /> : <ChatBubbleOutlineIcon />}
            </ChatButton>

        </Box>
    );
};

export default Chat;