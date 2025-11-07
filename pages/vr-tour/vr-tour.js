// pages/vr-tour/vr-tour.js
Page({
  data: {
    statusBarHeight: 0,
    navBarHeight: 0,
    destinations: [
      {
        id: 1,
        title: '井冈山革命根据地',
        description: '中国革命的摇篮，体验星火燎原的岁月。',
        tag: '纪念馆',
        image: '/images/jinggangshan.png',
      },
      {
        id: 2,
        title: '遵义会议会址',
        description: '见证伟大转折，重温历史性的决策瞬间。',
        tag: '旧址',
        image: '/images/zunyi.png',
      },
      {
        id: 3,
        title: '延安宝塔山',
        description: '革命圣地的象征，感受延安精神的力量。',
        tag: '地标',
        image: '/images/yanan.png',
      },
    ],
  },
  onLoad() {
    const systemInfo = wx.getSystemInfoSync();
    const menuButtonInfo = wx.getMenuButtonBoundingClientRect();
    this.setData({
      statusBarHeight: systemInfo.statusBarHeight,
      navBarHeight: (menuButtonInfo.top - systemInfo.statusBarHeight) * 2 + menuButtonInfo.height
    });
  }
})
