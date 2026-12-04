import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'ctrip.android.view',
  name: '携程旅行',
  groups: [
    {
      key: 1,
      name: '更新提示',
      fastQuery: true,
      matchTime: 10000,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          activityIds:
            'ctrip.android.publicproduct.home.view.CtripHomeActivity',
          matches:
            '@ImageView[desc="关闭"][clickable=true][visibleToUser=true] <3 FrameLayout < FrameLayout < [id="android:id/content"]',
          snapshotUrls: 'https://i.gkd.li/i/13218347',
        },
      ],
    },
    {
      key: 2,
      name: '全屏广告-弹窗广告',
      desc: '点击[x]掉',
      rules: [
        {
          key: 0,
          fastQuery: true,
          matchTime: 10000,
          actionMaximum: 1,
          resetMatch: 'app',
          activityIds: [
            'ctrip.android.publicproduct.home.view.CtripHomeActivity',
            'ctrip.business.planthome.CtripPlantHomeActivity',
            'ctrip.android.publicproduct.home.business.activity.CtripHomeActivity',
          ],
          matches:
            '@ImageView[clickable=true][vid="a"][width<111 && height<111] <<(10-n) [id="android:id/content"]',
          snapshotUrls: [
            'https://i.gkd.li/i/16357287',
            'https://i.gkd.li/i/19050401',
            'https://i.gkd.li/i/20921664',
            'https://i.gkd.li/i/35824584',
          ],
          exampleUrls: 'https://e.gkd.li/4c48c69c-9f46-4349-b230-9ab6f143ffae',
        },
      ],
    },
  ],
});
