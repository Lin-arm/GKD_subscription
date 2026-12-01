import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.xcgl.chengla',
  name: '橙啦',
  groups: [
    {
      key: 1,
      name: '功能类-自动打卡',
      desc: '首页右上角[学习打卡]',
      matchTime: 16000,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          fastQuery: true,
          activityIds: '.modules.MainActivity',
          matches:
            '[vid="homedaka_status"][text="学习打卡"] - ImageView < @[vid="ll_unclock"][clickable=true] < [vid="viewfliper"]',
          snapshotUrls: 'https://i.gkd.li/i/35687027',
          exampleUrls: 'https://e.gkd.li/255df8de-63bd-4b72-8997-694206b73be3',
        },
      ],
    },
  ],
});
