import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.eastmoney.android.choice',
  name: 'Choice数据',
  groups: [
    {
      key: 1,
      name: '权限提示-通知权限',
      desc: '点击[下次再说]',
      matchTime: 10000,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          fastQuery: true,
          activityIds:
            'com.eastmoney.android.module.launcher.internal.home.HomeActivity',
          matches: [
            '[text*="通知" || text*="消息"][visibleToUser=true]',
            '[text="下次再说"][clickable=true]',
          ],
          snapshotUrls: 'https://i.gkd.li/i/36206171',
        },
      ],
    },
  ],
});
