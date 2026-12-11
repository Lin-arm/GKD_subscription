import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.oceanwing.soundcore',
  name: '安克影音',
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
          activityIds: 'com.oceanwing.soundcore.activity.SoundCoreMainActivity',
          matches: [
            '[vid="tvContent"][text*="通知权限"]',
            '[vid="tvCommonNegative"][text="取消"][visibleToUser=true]',
          ],
          snapshotUrls: 'https://i.gkd.li/i/36206231',
        },
      ],
    },
  ],
});
