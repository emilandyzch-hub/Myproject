Page({
  data:{ plan: [] },
  onShow(){
    let r = getApp().globalData.assessmentResult;
    if(!r){
      try{ r = wx.getStorageSync('assessmentResult'); }catch(e){}
    }
    if(r && r.plan){
      const cache = wx.getStorageSync('userPlanDone') || {};
      const merged = r.plan.map((p, idx)=> cache[idx] ? `${p} ✅` : p);
      this.setData({ plan: merged });
    }
  },
  markDone(e){
    const idx = Number(e.currentTarget.dataset.index);
    const cache = wx.getStorageSync('userPlanDone') || {};
    cache[idx] = true;
    try{ wx.setStorageSync('userPlanDone', cache); }catch(e){}
    this.onShow();
  }
}); 