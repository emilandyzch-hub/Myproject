Page({
  data:{ result: null },
  onShow(){
    let r = getApp().globalData.assessmentResult;
    if(!r){
      try{ r = wx.getStorageSync('assessmentResult'); }catch(e){}
    }
    if(!r){
      wx.showToast({title:'暂无评估结果，请先完成评估', icon:'none'});
      setTimeout(()=>{ wx.redirectTo({url:'/pages/assessment/index'}); }, 800);
      return;
    }
    this.setData({result:r});
  },
  goPlan(){
    wx.navigateTo({url:'/pages/plan/index'});
  },
  saveResult(){
    const doSaveHistory = ()=>{
      try{
        const list = wx.getStorageSync('historyResults') || [];
        const stamp = Date.now();
        list.unshift({ ...this.data.result, time: stamp });
        wx.setStorageSync('historyResults', list.slice(0,20));
      }catch(e){}
    };

    // Step 1: ask nickname add?
    wx.showModal({
      title: '是否在图片上加上你的昵称？',
      success: (res)=>{
        if(res.confirm){
          // input nickname
          wx.showModal({
            title: '请输入昵称',
            editable: true,
            placeholderText: '昵称',
            success: (nameRes)=>{
              let nickname = (nameRes.content||'').trim();
              if(!nickname){ nickname = '匿名'; }
              // confirm nickname
              wx.showModal({
                title: '确认昵称',
                content: `是否以${nickname}显示？`,
                success: (c1)=>{
                  const finalNickname = c1.confirm ? nickname : '匿名';
                  // Step 2: ask generate image?
                  wx.showModal({
                    title: '是否生成图片？',
                    success: (g)=>{
                      if(g.confirm){
                        doSaveHistory();
                        const payload = encodeURIComponent(JSON.stringify(this.data.result));
                        wx.navigateTo({ url: `/pages/preview/index?result=${payload}&nickname=${encodeURIComponent(finalNickname)}` });
                      }
                    }
                  });
                }
              });
            }
          });
        } else {
          // user cancelled nickname add -> use default nickname
          wx.showModal({
            title: '确认昵称',
            content: '是否以默认的昵称显示？',
            success: (c2)=>{
              const finalNickname = c2.confirm ? '匿名' : '匿名';
              wx.showModal({
                title: '是否生成图片？',
                success: (g)=>{
                  if(g.confirm){
                    doSaveHistory();
                    const payload = encodeURIComponent(JSON.stringify(this.data.result));
                    wx.navigateTo({ url: `/pages/preview/index?result=${payload}&nickname=${encodeURIComponent(finalNickname)}` });
                  }
                }
              });
            }
          });
        }
      }
    });
  }
}); 