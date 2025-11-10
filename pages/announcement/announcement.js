Page({
  data: {
    theme: wx.getSystemInfoSync().theme,
  },
  onLoad: function () {
    this.setData({
      theme: wx.getSystemInfoSync().theme,
    });
  },
  onThemeChange: function () {
    this.setData({
      theme: wx.getSystemInfoSync().theme,
    });
  },
  navigateBack: function() {
    wx.navigateBack();
  }
});
