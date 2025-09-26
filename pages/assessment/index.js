const { QUESTIONS, evaluate } = require('../../utils/scoring');

function assertUniqueQuestions(questions){
  const ids = new Set();
  for(const q of questions){
    if(ids.has(q.id)){
      console.warn('Duplicate question id found:', q.id);
    }
    ids.add(q.id);
  }
  if(questions.length !== 30){
    console.warn('Expected 30 questions, got', questions.length);
  }
}

Page({
  data: {
    questions: QUESTIONS,
    currentIndex: 0,
    answers: Array(QUESTIONS.length).fill(null),
    progressPercent: 0,
    currentQuestion: null
  },
  onLoad(){
    assertUniqueQuestions(this.data.questions);
    this.updateProgress();
    this.updateCurrentQuestion();
  },
  updateProgress(){
    const answered = this.data.answers.filter(v => typeof v === 'number').length;
    const percent = Math.round((answered / this.data.questions.length) * 100);
    this.setData({ progressPercent: percent });
  },
  updateCurrentQuestion(){
    const q = this.data.questions[this.data.currentIndex];
    this.setData({ currentQuestion: q });
  },
  onChoose(e){
    const value = Number(e.detail.value);
    const idx = this.data.currentIndex;
    const next = this.data.answers.slice();
    next[idx] = value;
    this.setData({ answers: next }, ()=>{
      this.updateProgress();
    });
  },
  prev(){
    if(this.data.currentIndex === 0) return;
    this.setData({ currentIndex: this.data.currentIndex - 1 }, ()=>{
      this.updateCurrentQuestion();
    });
  },
  next(){
    if(this.data.currentIndex >= this.data.questions.length - 1) return;
    this.setData({ currentIndex: this.data.currentIndex + 1 }, ()=>{
      this.updateCurrentQuestion();
    });
  },
  submit(){
    const incomplete = this.data.answers.some(v => typeof v !== 'number');
    if(incomplete){
      wx.showToast({title:'请完成所有题目', icon:'none'});
      return;
    }
    const result = evaluate(this.data.answers);
    try{ wx.setStorageSync('assessmentResult', result); }catch(e){}
    getApp().globalData.assessmentResult = result;
    wx.navigateTo({ url: '/pages/result/index' });
  }
}); 