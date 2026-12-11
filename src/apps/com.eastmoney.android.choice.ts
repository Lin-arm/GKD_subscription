import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.eastmoney.android.choice',
  name: 'Choice数据',
  groups: [
    {
      key: 1,
      name: '权限提示-通知权限',
      matchTime: 10000,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          fastQuery: true,
          activityIds:
            'com.eastmoney.android.module.launcher.internal.home.HomeActivity',
          matches: [
            '[vid="alertTitle"][text="通知提醒"]',
            '[id="android:id/message"][text*="发送通知"]',
            '[id="android:id/button2"][text="下次再说"][visibleToUser=true]',
          ],
          snapshotUrls: 'https://i.gkd.li/i/36206171',
        },
      ],
    },
  ],
});
