Page({
  data: {
    carouselItems: [
      { image: "/images/1.png" },
      { image: "/images/2.png" },
      { image: "/images/3.png" }
    ],
    gridMenuItems: [
      { icon: "/images/smart_toy.png", title: "AI问答", subtitle: "智能讲解" },
      { icon: "/images/vr.png", title: "VR实景", subtitle: "沉浸体验" },
      { icon: "/images/tour.png", title: "导游导览", subtitle: "景区路线" },
      { icon: "/images/calendar.png", title: "预约", subtitle: "参观预定" }
    ],
    stories: [
      { image: "/images/4.png", title: "峥嵘岁月", subtitle: "长征中的英雄事迹" },
      { image: "/images/5.png", title: "永不磨灭的番号", subtitle: "一位无名英雄的生平" },
      { image: "/images/6.png", title: "浴血奋战", subtitle: "抗日战争的记忆" }
    ],
    historicalEvents: [
      { title: "遵义会议", description: "生死攸关的转折点，确立了毛泽东在党和红军中的领导地位。", image: "/images/7.png" },
      { title: "开国大典", description: "1949年10月1日，中华人民共和国中央人民政府成立。", image: "/images/8.png" }
    ],
    revolutionaryRelics: [
      { image: "/images/9.png", title: "汉阳造步枪" },
      { image: "/images/10.png", title: "红军草鞋" }
    ]
  },
  onLoad: function () {

  }
})
