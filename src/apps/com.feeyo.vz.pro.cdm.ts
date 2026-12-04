import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.feeyo.vz.pro.cdm',
  name: '飞常准业内版',
  groups: [
    {
      key: 1,
      name: '开屏广告',
      fastQuery: true,
      matchTime: 10000,
      actionMaximum: 3, // 可能没点上
      actionMaximumKey: 0,
      resetMatch: 'app',
      priorityTime: 10000,
      rules: [
        {
          key: 0,
          matches:
            '[text*="跳过"][text.length<10][width<500 && height<300][visibleToUser=true]',
          snapshotUrls: 'https://i.gkd.li/i/35818023',
        },
        {
          key: 1,
          matches:
            '@View[clickable=true][width<160 && height<160] - [width>=720] <2 FrameLayout[childCount=3] < * < [vid="splashAdContainer"]',
          snapshotUrls: 'https://i.gkd.li/i/35538338',
        },
      ],
    },
  ],
});
