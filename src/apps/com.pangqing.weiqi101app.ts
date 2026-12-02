import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.pangqing.weiqi101app',
  name: '101围棋',
  groups: [
    {
      key: 1,
      name: '更新提示',
      desc: '点击[取消]',
      matchTime: 10000,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          activityIds: '.MainActivity',
          matches:
            '[desc="发现新版本"] < View + View > [clickable=true][desc="取消"]',
          snapshotUrls: 'https://i.gkd.li/i/35743227',
        },
      ],
    },
  ],
});
