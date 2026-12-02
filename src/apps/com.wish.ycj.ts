import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.wish.ycj',
  name: '云成绩',
  groups: [
    {
      key: 1,
      name: '开屏广告',
      fastQuery: true,
      matchTime: 10000,
      actionMaximum: 1,
      actionMaximumKey: 1,
      resetMatch: 'app',
      priorityTime: 10000,
      rules: [
        {
          key: 1,
          name: '①点击[跳过]',
          matches:
            '[text*="跳过"][clickable=true][text.length<10][width<500 && height<300]',
          snapshotUrls: [
            'https://i.gkd.li/i/35751241',
            'https://i.gkd.li/i/35751246',
          ],
        },
        {
          key: 2,
          name: '②坐标点击[跳过]',
          position: {
            left: 'width * -3.068',
            top: 'height * 0.4492',
          },
          excludeMatches: '[text*="跳过"]',
          matches: '@[vid="ptg_ad_logo"] > [text="广告"][visibleToUser=true]',
          snapshotUrls: 'https://i.gkd.li/i/35751243',
        },
      ],
    },
  ],
});
