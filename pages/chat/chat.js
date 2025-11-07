// pages/chat/chat.js
Page({
  data: {
    messages: [
      {
        isAI: true,
        avatar: '/images/ai-avatar.png',
        sender: 'AI向导',
        text: '您好！我是您的专属红色历史向导，有什么可以帮您？',
        isTyping: false
      },
      {
        isAI: false,
        avatar: '/images/user-avatar.png',
        sender: '游客',
        text: '请介绍一下XX战役的历史背景。',
        isTyping: false
      },
      {
        isAI: true,
        avatar: '/images/ai-avatar.png',
        sender: 'AI向导',
        isTyping: true
      }
    ],
    suggestedQuestions: [
      '景区的开放时间是？',
      '介绍一下XX战役',
      '门票价格是多少？'
    ]
  }
});
