import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'org.breezyweather',
  name: 'Breezy Weather',
  groups: [
    {
      key: 1,
      name: '功能类-打开app自动点击[体感温度]',
      desc: '打开app只点击一次',
      activityIds: '.ui.main.MainActivity',
      fastQuery: true,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          matches:
            '@[text="体感温度"][checked=false] <n [vid="hourly_block_button_group"][childCount=3]',
          snapshotUrls: 'https://i.gkd.li/i/36311179',
          excludeSnapshotUrls: 'https://i.gkd.li/i/36311153', // 已点击[体感温度]
          exampleUrls: 'https://e.gkd.li/fe0571c3-b34a-4cce-a189-a3b6b0f5cd53',
        },
      ],
    },
  ],
});
