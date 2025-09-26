App({
  onLaunch() {
    try {
      const existing = wx.getStorageSync('assessmentResult');
      if (existing) {
        this.globalData.assessmentResult = existing;
      }
    } catch (e) {}
  },
  globalData: {
    assessmentResult: null
  }
}); 