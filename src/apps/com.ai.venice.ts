import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.ai.venice',
  name: 'Venice AI',
  groups: [
    {
      key: 1,
      name: '局部广告',
      rules: [
        {
          fastQuery: true,
          activityIds: '.MainActivity',
          matches:
            'SvgView < @Button[desc="关闭"][clickable=true] + Button[clickable=true] > [text="去探索"][clickable=false][visibleToUser=true]',
          snapshotUrls: 'https://i.gkd.li/i/36310728',
          exampleUrls: 'https://e.gkd.li/b03d0703-7544-452f-b565-e1176903d9e8',
        },
      ],
    },
  ],
});
