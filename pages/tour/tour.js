Page({
  data: {
    scenicSpots: [
      {
        id: 1,
        image: '/images/memorial_hall.jpg',
        title: '红军纪念馆',
        description: '一座承载着红军长征光辉历史的纪念馆，馆内陈列着珍贵的历史文物和详实的图文资料。'
      },
      {
        id: 2,
        image: '/images/martyrs_cemetery.jpg',
        title: '革命烈士陵园',
        description: '庄严肃穆的革命烈士陵园，安息着为革命事业英勇献身的英雄们，是进行爱国主义教育的重要基地。'
      },
      {
        id: 3,
        image: '/images/revolutionary_site.jpg',
        title: '革命旧址群',
        description: '保存完好的革命旧址建筑群，带领游客穿越时空，亲身感受革命先辈们的奋斗足迹。'
      }
    ]
  },
  navigateBack: function () {
    wx.navigateBack();
  },
  onLoad: function () {

  }
})
