import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.sankuai.meituan.takeoutnew',
  name: '美团外卖',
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
          activityIds: 'com.sankuai.waimai.business.page.homepage.MainActivity',
          matches: '[vid="wm_upgrade_force_cancel"]',
          snapshotUrls: 'https://i.gkd.li/i/13415044',
        },
      ],
    },
    {
      key: 3,
      name: '全屏广告-弹窗广告',
      rules: [
        {
          key: 0,
          activityIds:
            'com.sankuai.waimai.bussiness.order.detail.WMOrderDetailActivity',
          matches:
            '@ImageView[clickable=true] - FrameLayout > FrameLayout > FrameLayout TextView[text="点我领取"]',
          snapshotUrls: 'https://i.gkd.li/i/13175526',
        },
        {
          key: 1,
          fastQuery: true,
          activityIds: 'com.sankuai.waimai.business.page.homepage.MainActivity',
          matches:
            'ImageView < @[clickable=true] - FrameLayout >5 [text="外卖神券"][visibleToUser=true]',
          snapshotUrls: 'https://i.gkd.li/i/25865139',
          exampleUrls: 'https://e.gkd.li/b82ac99a-4902-453f-a59d-a11bf55560aa',
        },
      ],
    },
    {
      key: 4,
      name: '局部广告-直播悬浮窗',
      desc: '点击关闭',
      rules: [
        {
          fastQuery: true,
          activityIds:
            'com.sankuai.waimai.business.restaurant.poicontainer.WMRestaurantActivity',
          matches:
            '@ImageView[clickable=true][visibleToUser=true] + [text="正在讲解"]',
          exampleUrls: 'https://e.gkd.li/d7119268-6710-4bf4-a46c-eaefa4105791',
          snapshotUrls: 'https://i.gkd.li/i/16359035',
        },
      ],
    },
    {
      key: 5,
      name: '功能类-付款后自动点击完成',
      fastQuery: true,
      rules: [
        {
          key: 0,
          name: '支付完成',
          action: 'clickCenter', // https://github.com/AIsouler/GKD_subscription/issues/1028
          activityIds:
            'com.meituan.android.hybridcashier.HybridCashierActivity',
          matches:
            '@Button[text="完成"][clickable=true] < View[index=parent.childCount.minus(1)] <n View <<(4-n) View - TextView < View <<(3-n) WebView[text="支付成功"][visibleToUser=true] <<2 [vid="mil_container"]',
          snapshotUrls: 'https://i.gkd.li/i/36926773',
          exampleUrls: 'https://e.gkd.li/8a020236-79f2-4af5-9959-67fc43f75b74',
        },
      ],
    },
  ],
});
