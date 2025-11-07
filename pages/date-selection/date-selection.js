Page({
  data: {
    year: 2025,
    month: 8,
    days: [],
    weekdays: ['一', '二', '三', '四', '五', '六', '日'],
  },
  onLoad: function () {
    this.generateCalendar(this.data.year, this.data.month);
  },
  generateCalendar: function (year, month) {
    const firstDay = new Date(year, month - 1, 1).getDay();
    const daysInMonth = new Date(year, month, 0).getDate();
    const days = [];

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < (firstDay === 0 ? 6 : firstDay - 1); i++) {
      days.push({ empty: true });
    }

    // Add cells for each day of the month
    for (let i = 1; i <= daysInMonth; i++) {
      let status = '可预约';
      if (i === 10 || i === 17) {
        status = '已约满';
      }
      days.push({
        day: i,
        status: status,
        isToday: i === 3, // Assuming today is the 3rd
      });
    }

    this.setData({
      days: days,
    });
  },
});
