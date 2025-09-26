const QUESTIONS = [
  { id: 1, text: '每天蔬菜水果摄入是否≥5份？', options: ['从不','偶尔','经常','总是'], scores: [0, 1, 2, 3], tags: ['diet'] },
  { id: 2, text: '每周中等强度运动≥150分钟？', options: ['从不','偶尔','经常','总是'], scores: [0, 1, 2, 3], tags: ['exercise'] },
  { id: 3, text: '是否吸烟？', options: ['重度','偶尔','已戒','从不'], scores: [0, 1, 2, 3], tags: ['smoke'] },
  { id: 4, text: '饮酒频率？', options: ['重度','偶尔','社交','从不'], scores: [0, 1, 2, 3], tags: ['alcohol'] },
  { id: 5, text: '夜间睡眠时长（7-9小时为宜）', options: ['<5h','5-6h','7-9h','>9h'], scores: [0, 1, 3, 1], tags: ['sleep'] },
  { id: 6, text: '是否每天走路≥8000步', options: ['从不','偶尔','经常','总是'], scores: [0,1,2,3], tags: ['exercise'] },
  { id: 7, text: '体重管理（BMI 18.5-24）', options: ['严重偏离','偏离','基本适中','理想'], scores: [0,1,2,3], tags: ['weight'] },
  { id: 8, text: '早餐规律', options: ['从不','偶尔','经常','总是'], scores: [0,1,2,3], tags: ['diet'] },
  { id: 9, text: '含糖饮料摄入', options: ['每天','每周数次','偶尔','几乎不'], scores: [0,1,2,3], tags: ['diet'] },
  { id: 10, text: '蔬菜颜色多样性', options: ['单一','一般','较好','丰富'], scores: [0,1,2,3], tags: ['diet'] },
  { id: 11, text: '心理压力管理', options: ['差','一般','较好','很好'], scores: [0,1,2,3], tags: ['mental'] },
  { id: 12, text: '是否定期体检', options: ['从不','偶尔','每年','每半年'], scores: [0,1,2,3], tags: ['checkup'] },
  { id: 13, text: '阳光/维D摄入', options: ['差','一般','较好','很好'], scores: [0,1,2,3], tags: ['vitd'] },
  { id: 14, text: '久坐时间（<8小时最佳）', options: ['>10h','8-10h','5-8h','<5h'], scores: [0,1,2,3], tags: ['sedentary'] },
  { id: 15, text: '高风险行为（安全带/头盔）', options: ['从不','偶尔','经常','总是'], scores: [0,1,2,3], tags: ['safety'] },
  { id: 16, text: '家庭/社会支持', options: ['差','一般','较好','很好'], scores: [0,1,2,3], tags: ['social'] },
  { id: 17, text: '屏幕使用时长（<2小时/日）', options: ['>6h','3-6h','1-3h','<1h'], scores: [0,1,2,3], tags: ['screen'] },
  { id: 18, text: '高盐食物频率', options: ['每天','每周数次','偶尔','几乎不'], scores: [0,1,2,3], tags: ['diet'] },
  { id: 19, text: '外卖/加工食品依赖', options: ['高','中','低','几乎无'], scores: [0,1,2,3], tags: ['diet'] },
  { id: 20, text: '饮水量（1.5-2L/日）', options: ['很少','不足','基本达标','充足'], scores: [0,1,2,3], tags: ['water'] },
  { id: 21, text: '口腔健康（刷牙/牙线/洁牙）', options: ['差','一般','较好','很好'], scores: [0,1,2,3], tags: ['oral'] },
  { id: 22, text: '免疫接种与基础病管理', options: ['差','一般','较好','很好'], scores: [0,1,2,3], tags: ['chronic'] },
  { id: 23, text: '膳食纤维（全谷/豆类/坚果）', options: ['少','一般','较多','丰富'], scores: [0,1,2,3], tags: ['diet'] },
  { id: 24, text: '情绪睡前放松', options: ['从不','偶尔','经常','总是'], scores: [0,1,2,3], tags: ['sleep'] },
  { id: 25, text: '居住环境通风与空气质量', options: ['差','一般','较好','很好'], scores: [0,1,2,3], tags: ['env'] },
  { id: 26, text: '食盐摄入（<5g/日）', options: ['多','偏多','适中','清淡'], scores: [0,1,2,3], tags: ['diet'] },
  { id: 27, text: '红肉/加工肉频率', options: ['每天','每周数次','偶尔','几乎不'], scores: [0,1,2,3], tags: ['diet'] },
  { id: 28, text: '乳制品/钙摄入', options: ['很少','不足','基本达标','充足'], scores: [0,1,2,3], tags: ['diet'] },
  { id: 29, text: '血压/血脂自我监测', options: ['从不','偶尔','经常','规律'], scores: [0,1,2,3], tags: ['checkup'] },
  { id: 30, text: '户外步行/轻体力活动', options: ['从不','偶尔','经常','总是'], scores: [0,1,2,3], tags: ['exercise'] }
];

function computeTotalScore(answers){
  let total = 0;
  const tagScores = {};
  const tagCounts = {};
  for(let i=0;i<QUESTIONS.length;i++){
    const q = QUESTIONS[i];
    const a = answers[i];
    const add = typeof a === 'number' ? (q.scores[a] || 0) : 0;
    total += add;
    q.tags.forEach(t=>{
      tagScores[t] = (tagScores[t]||0) + add;
      tagCounts[t] = (tagCounts[t]||0) + 1;
    });
  }
  return { total, tagScores, tagCounts };
}

function predictLifespan(totalScore){
  const min = 60, max = 100;
  const normalized = Math.max(0, Math.min(90, totalScore));
  const span = min + Math.round((normalized / 90) * (max - min));
  return span;
}

function levelFromPercent(p){
  if(p >= 85) return '优秀';
  if(p >= 70) return '良好';
  if(p >= 50) return '一般';
  return '待改进';
}

function buildDimensions(tagScores, tagCounts){
  const dims = [];
  Object.keys(tagScores).forEach(tag=>{
    const got = tagScores[tag];
    const cnt = tagCounts[tag] || 1;
    const max = cnt * 3;
    const percent = Math.round((got / max) * 100);
    dims.push({ tag, score: got, max, percent, level: levelFromPercent(percent) });
  });
  // sort by percent ascending to突出薄弱环节
  dims.sort((a,b)=> a.percent - b.percent);
  return dims;
}

function makeSuggestions(tagScores){
  const suggestions = [];
  const add = (cond, text) => { if(cond) suggestions.push(text); };
  add((tagScores.diet||0) < 12, '提升膳食质量：蔬果≥5份、全谷杂豆、少糖少盐。');
  add((tagScores.exercise||0) < 9, '运动处方：每周≥150分钟有氧+2次力量训练。');
  add((tagScores.sleep||0) < 6, '睡眠优化：固定作息，睡前1小时不看屏，7-9小时。');
  add((tagScores.smoke||0) < 2, '戒烟支持：寻求专业帮助，避免二手烟暴露。');
  add((tagScores.alcohol||0) < 2, '限酒：男性≤2杯/日，女性≤1杯/日，或尽量不饮。');
  add((tagScores.sedentary||0) < 6, '减少久坐：每30-60分钟起身活动2-3分钟。');
  add((tagScores.mental||0) < 6, '心理健康：正念/冥想10分钟，必要时寻求咨询。');
  add((tagScores.checkup||0) < 6, '健康管理：年度体检与血压血脂血糖自测。');
  add((tagScores.weight||0) < 4, '体重管理：合理能量与力量训练，关注腰围。');
  add((tagScores.oral||0) < 4, '口腔护理：早晚刷牙+牙线，6-12个月洁牙。');
  return suggestions;
}

function makeLongevityPlan(tagScores){
  return [
    '每日清单：蔬果5份、步数8000、饮水≥8杯、睡7-9小时',
    '每周计划：150分钟有氧+2次力量，1-2次高强度间歇',
    '每月任务：一次户外徒步/骑行，尝试新健康食谱',
    '每季度：体检或关键指标复查，更新目标与奖励机制'
  ];
}

function evaluate(answers){
  const { total, tagScores, tagCounts } = computeTotalScore(answers);
  const predictedLifespan = predictLifespan(total);
  const dimensions = buildDimensions(tagScores, tagCounts);
  const suggestions = makeSuggestions(tagScores);
  const plan = makeLongevityPlan(tagScores);
  return { totalScore: total, predictedLifespan, dimensions, suggestions, plan };
}

module.exports = {
  QUESTIONS,
  evaluate
}; 