const CANVAS_ID = 'resultCanvas';

Page({
  data:{
    result: null,
    nickname: '',
    imagePath: '',
    canvasWidth: 700,
    canvasHeight: 1000
  },
  onLoad(query){
    try{
      const res = JSON.parse(decodeURIComponent(query.result||'%7B%7D'));
      const nickname = query.nickname ? decodeURIComponent(query.nickname) : '';
      this.setData({ result: res, nickname }, ()=>{
        this.generatePreview();
      });
    }catch(e){
      wx.showToast({title:'数据异常', icon:'none'});
    }
  },
  generatePreview(){
    const sys = wx.getSystemInfoSync();
    const scale = sys.pixelRatio || 2;
    const width = Math.min(sys.windowWidth - 32, 700);
    const height = 1000; // fixed height for simplicity
    this.setData({ canvasWidth: width, canvasHeight: height });
    const ctx = wx.createCanvasContext(CANVAS_ID, this);

    // background
    ctx.setFillStyle('#ffffff');
    ctx.fillRect(0,0,width,height);

    // header text
    ctx.setFillStyle('#111');
    ctx.setFontSize(24);
    ctx.fillText('健康评估报告', 20, 40);

    // lifespan & score
    ctx.setFontSize(18);
    ctx.setFillStyle('#666');
    ctx.fillText('寿命预测', 20, 80);
    ctx.setFontSize(36);
    ctx.setFillStyle('#111');
    ctx.fillText(`${this.data.result.predictedLifespan} 岁`, 20, 120);

    ctx.setFontSize(18);
    ctx.setFillStyle('#666');
    ctx.fillText('总体评分', width/2, 80);
    ctx.setFontSize(36);
    ctx.setFillStyle('#111');
    ctx.fillText(`${this.data.result.totalScore} 分`, width/2, 120);

    // nickname
    if(this.data.nickname){
      ctx.setFillStyle('#07c160');
      ctx.setFontSize(16);
      ctx.fillText(`昵称：${this.data.nickname}`, 20, 160);
    }

    // dimensions (top 5 weakest)
    const dims = (this.data.result.dimensions||[]).slice(0,5);
    let y = 200;
    ctx.setFillStyle('#111');
    ctx.setFontSize(18);
    ctx.fillText('健康维度（薄弱优先）', 20, y);
    y += 30;
    dims.forEach(d=>{
      ctx.setFillStyle('#666');
      ctx.setFontSize(14);
      ctx.fillText(`${d.tag}  ${d.percent}%  ${d.level}`, 20, y);
      y += 24;
    });

    // suggestions (top 4)
    y += 10;
    ctx.setFillStyle('#111');
    ctx.setFontSize(18);
    ctx.fillText('建议（节选）', 20, y);
    y += 30;
    (this.data.result.suggestions||[]).slice(0,4).forEach(s=>{
      wrapText(ctx, s, 20, y, width - 40, 18, 22);
      y += 44;
    });

    ctx.draw(false, ()=>{
      wx.canvasToTempFilePath({
        canvasId: CANVAS_ID,
        width,
        height,
        destWidth: width*scale,
        destHeight: height*scale,
        fileType: 'jpg',
        quality: 0.92,
        success: (res)=>{
          this.setData({ imagePath: res.tempFilePath });
        },
        fail: ()=>{
          wx.showToast({title:'生成失败', icon:'none'});
        }
      }, this);
    });
  },
  cancel(){
    wx.navigateBack();
  },
  confirmSave(){
    // check album permission then save
    wx.getSetting({
      success: (s)=>{
        const granted = s.authSetting['scope.writePhotosAlbum'];
        if(granted){
          this.saveToAlbum();
        }else{
          wx.showModal({
            title: '权限请求',
            content: '是否允许保存在相册？',
            success: (r)=>{
              if(r.confirm){
                wx.authorize({
                  scope: 'scope.writePhotosAlbum',
                  success: ()=> this.saveToAlbum(),
                  fail: ()=> wx.showToast({title:'未授权', icon:'none'})
                });
              }
            }
          });
        }
      }
    });
  },
  saveToAlbum(){
    if(!this.data.imagePath){
      wx.showToast({title:'图片未就绪', icon:'none'});
      return;
    }
    wx.saveImageToPhotosAlbum({
      filePath: this.data.imagePath,
      success: ()=>{
        wx.showToast({title:'已保存到相册', icon:'success'});
        setTimeout(()=> wx.navigateBack(), 600);
      },
      fail: ()=> wx.showToast({title:'保存失败', icon:'none'})
    });
  }
});

function wrapText(ctx, text, x, y, maxWidth, fontSize, lineHeight){
  const chars = text.split('');
  let line = '';
  ctx.setFontSize(fontSize);
  for(let i=0;i<chars.length;i++){
    const test = line + chars[i];
    const w = ctx.measureText(test).width;
    if(w > maxWidth && i>0){
      ctx.fillText(line, x, y);
      line = chars[i];
      y += lineHeight;
    } else {
      line = test;
    }
  }
  if(line){ ctx.fillText(line, x, y); }
} 