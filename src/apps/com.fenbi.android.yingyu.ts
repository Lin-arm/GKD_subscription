import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.fenbi.android.yingyu',
  name: '粉笔四六级',
  groups: [
    {
      key: 1,
      name: '功能类-每日自动[打卡]',
      desc: '点击1次[立即打卡]',
      rules: [
        {
          fastQuery: true,
          actionMaximum: 1,
          resetMatch: 'app',
          activityIds: '.tab.YYHomeActivity',
          matches: '[vid="signImmediatelyView"][clickable=true]',
          snapshotUrls: 'https://i.gkd.li/i/35741201',
          exampleUrls: 'https://e.gkd.li/02d8e303-d974-4ceb-a5f4-7a4148f96a53',
        },
      ],
    },
  ],
});
