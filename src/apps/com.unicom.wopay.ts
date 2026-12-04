import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.unicom.wopay',
  name: '沃钱包',
  groups: [
    {
      key: 0,
      name: '全屏广告-弹窗广告',
      desc: '点击×掉',
      rules: [
        {
          fastQuery: true,
          activityIds: 'com.unicom.wopay.app.MainActivity',
          matches:
            '@ImageView[clickable=true][width<120 && height<300] <2 View < View < View < View < FrameLayout < FrameLayout < [id="android:id/content"]',
          snapshotUrls: 'https://i.gkd.li/i/35824590',
          exampleUrls: 'https://e.gkd.li/3c7c7abf-868b-45a6-8541-027cf22ea7ff',
        },
      ],
    },
  ],
});
