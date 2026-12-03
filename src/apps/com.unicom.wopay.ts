import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.unicom.wopay',
  name: '沃钱包',
  groups: [
    {
      key: 0,
      name: '更新提示-升级弹窗',
      desc: '点击×关闭',
      fastQuery: true,
      rules: [
        {
          activityIds: 'com.unicom.wopay.app.MainActivity',
          matches:
            '@[clickable=true][childCount=0][width<120][height<300] - [clickable=true][childCount=0][width>800] < [childCount=2] <<(10-n) [id="android:id/content"]',
          snapshotUrls: 'https://i.gkd.li/i/35824590',
        },
      ],
    },
  ],
});
