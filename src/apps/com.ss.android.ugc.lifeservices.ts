import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.ss.android.ugc.lifeservices',
  name: '抖省省',
  groups: [
    {
      key: 1,
      name: '功能类-自动[放弃支付]',
      desc: '弹窗-点击[放弃支付]',
      rules: [
        {
          activityIds: [
            'com.ss.android.ugc.aweme.main.MainActivity',
            'com.bytedance.locallife.page.pdp.LifePdpActivity',
            'com.android.ttcjpaysdk.base.ui.dialog.CJPayLynxStandardKeepActivity',
          ],
          matches: '[visibleToUser=true][desc^="放弃支付"]',
          snapshotUrls: [
            'https://i.gkd.li/i/30941609',
            'https://i.gkd.li/i/31027911',
            'https://i.gkd.li/i/35936491',
          ],
          exampleUrls: 'https://e.gkd.li/f93e7986-a67c-4f9f-a553-82d683a0d42e',
        },
      ],
    },
    {
      key: 2,
      name: '功能类-选择[继续支付]',
      desc: '(⚠️与上一条规则互斥,不要同时启用) 点击[继续支付]',
      rules: [
        {
          activityIds: [
            'com.ss.android.ugc.aweme.main.MainActivity',
            'com.bytedance.locallife.page.pdp.LifePdpActivity',
            'com.android.ttcjpaysdk.base.ui.dialog.CJPayLynxStandardKeepActivity',
          ],
          matches: '[visibleToUser=true][desc^="继续支付"]',
          snapshotUrls: [
            'https://i.gkd.li/i/30941609',
            'https://i.gkd.li/i/31027911',
            'https://i.gkd.li/i/35936491',
          ],
          exampleUrls: 'https://e.gkd.li/f93e7986-a67c-4f9f-a553-82d683a0d42e',
        },
      ],
    },
    {
      key: 3,
      name: '功能类-自动[确认切换]支付方式',
      desc: '坐标点击[仍要切换]',
      rules: [
        {
          fastQuery: true,
          activityIds:
            'com.android.ttcjpaysdk.base.ui.dialog.CJPayLynxStandardKeepActivity',
          position: {
            left: 'width * 0.2443',
            top: 'height * 0.8514',
          },
          matches:
            '@ViewGroup[visibleToUser=true][height<700][childCount=0] -2 ScrollView[width=getPrev(3).width] < FrameLayout[childCount=3] < * < * < [id="android:id/content"]',
          snapshotUrls: 'https://i.gkd.li/i/36275739',
        },
      ],
    },
    {
      key: 4,
      name: '功能类-确认放弃绑卡支付',
      desc: '点击[退出]',
      rules: [
        {
          activityIds:
            'com.android.ttcjpaysdk.thirdparty.front.counter.dypay.activity.DyPayStandardActivity',
          matches:
            '[desc="还差一步完成支付"] +n [visibleToUser=true][desc*="退出"]',
          snapshotUrls: 'https://i.gkd.li/i/36430132',
          exampleUrls: 'https://e.gkd.li/8d4c3564-2ed2-49d2-b9a8-2d58093e86fa',
        },
      ],
    },
  ],
});
