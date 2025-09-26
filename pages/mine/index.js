Page({
  data:{ result: null, planProgress: -1, planDone: 0, planTotal: 0 },
  onShow(){
    try{
      const r = wx.getStorageSync('assessmentResult');
      if(r){ this.setData({result:r}); }
    }catch(e){}

    // compute plan progress if exists
    try{
      const r = wx.getStorageSync('assessmentResult');
      const plan = r && r.plan ? r.plan : [];
      const doneMap = wx.getStorageSync('userPlanDone') || {};
      const total = plan.length;
      const done = Object.keys(doneMap).filter(k=> doneMap[k]).length;
      const percent = total>0 ? Math.round((done/total)*100) : -1;
      this.setData({ planProgress: percent, planDone: done, planTotal: total });
    }catch(e){}
  },
  goAssessment(){
    wx.navigateTo({url:'/pages/assessment/index'});
  },
  goPlan(){
    wx.navigateTo({url:'/pages/plan/index'});
  },
  goGuide(){
    wx.navigateTo({url:'/pages/guide/index'});
  },
  resetAndStart(){
    try{
      wx.removeStorageSync('assessmentResult');
      wx.removeStorageSync('userPlanDone');
    }catch(e){}
    getApp().globalData.assessmentResult = null;
    wx.redirectTo({url:'/pages/assessment/index'});
  }
}); 