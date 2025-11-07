// pages/feedback/feedback.js
Page({
  /**
   * Page initial data
   */
  data: {
    menuButtonInfo: {},
    charCount: 0,
    uploadedImages: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAEZlA953FBn5HcWDgR-y1rYVBSbFhH33YXW1iOLfU3qrEZabx33RP-9Xxt7i3u0h6fl9dH5V1kpRm2Falri01Bgxljfq0f92kwpSOWkYDnXDMOKxJfXdpS9_21ndU-5rOK4uAX68dxur3saBvtxi5q6QNZ0kNk5-1iS-w7rL60YUwjWTOOH05fWOr0-b1PFgc_-ltiNb-1pUZW7tsncOZghxOP45VeEMkWavny7SRyAbFxSxJ0MD92xWLomkEX1bik4SKWzFtBVw',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuClxim0nxG1P-RmI41Wciy0oiitNNTWYSKpUWOM6M-_L3f9L9ycQyTsnHi9mLYVigvuZz5YO84g-rENHaXz7EJXKq9JjNgniylVGMt5sGeUplXWG6tFVyhy1Fc2cpaSuzIFbk_R75SEWuTODyGYWjUsNuTbYC95uz5pikRZgf03K3GWizweKnSaETf7SqA9uhsH4TxOX8tP0Bh7a6MXMV7EFA6mMOBYtXB2ntjqTlNDe1j6Xnh0uvVPF7R3kts9tN3CZsFoxg4nyA'
    ],
    isSubmitDisabled: true
  },

  /**
   * Lifecycle function--Called when page load
   */
  onLoad(options) {
    const menuButtonInfo = wx.getMenuButtonBoundingClientRect();
    this.setData({
      menuButtonInfo
    });
  },

  onBack() {
    wx.navigateBack();
  },

  onTextInput(e) {
    const charCount = e.detail.value.length;
    this.setData({
      charCount,
      isSubmitDisabled: charCount === 0
    });
  },

  addImage() {
    // This is a placeholder for the image selection logic
    if (this.data.uploadedImages.length < 3) {
      // In a real app, you would use wx.chooseImage here
      const newImages = this.data.uploadedImages.concat('https://via.placeholder.com/150');
      this.setData({
        uploadedImages: newImages
      });
    }
  },

  removeImage(e) {
    const index = e.currentTarget.dataset.index;
    const uploadedImages = [...this.data.uploadedImages];
    uploadedImages.splice(index, 1);
    this.setData({
      uploadedImages
    });
  },

  onSubmit() {
    wx.showToast({
      title: '提交成功',
      icon: 'success',
      duration: 2000
    });
  }
})
