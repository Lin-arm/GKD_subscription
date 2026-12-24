import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.huawei.hwread.dz',
  name: '华为阅读',
  groups: [
    {
      key: 1,
      name: '开屏广告',
      fastQuery: true,
      matchTime: 10000,
      actionMaximum: 1,
      resetMatch: 'app',
      priorityTime: 10000,
      rules: [
        {
          action: 'clickCenter', // https://github.com/AIsouler/GKD_subscription/issues/246
          matches:
            '[text*="跳过"][text.length<10][width<500 && height<300][visibleToUser=true]',
          snapshotUrls: 'https://i.gkd.li/i/15862073',
        },
      ],
    },
    {
      key: 2,
      name: '分段广告-阅读页面广告',
      desc: '①点击[广告] ②点击[直接关闭]',
      fastQuery: true,
      activityIds: [
        'com.huawei.reader.read.activity.BookBrowserActivity',
        'com.huawei.openalliance.ad.activity.FeedbackActivity',
      ],
      rules: [
        {
          key: 1,
          name: '①点击[广告]',
          matches: '[vid="ad_feed_back"][clickable=true]',
          snapshotUrls: [
            'https://i.gkd.li/i/36809789',
            'https://i.gkd.li/i/36809794',
          ],
          exampleUrls: [
            'https://e.gkd.li/510e27fb-e815-4369-addb-ed5d1684313e',
            'https://e.gkd.li/6c937791-70b2-454e-ab62-8f904ce36ca6',
          ],
        },
        {
          key: 2,
          preKeys: [1],
          name: '②点击[直接关闭]',
          matches: '[text="直接关闭"][clickable=true]',
          snapshotUrls: [
            'https://i.gkd.li/i/36809790',
            'https://i.gkd.li/i/36809798',
          ],
          exampleUrls: 'https://e.gkd.li/7a50f9cf-ad4d-4da4-8394-043eecf9de20',
        },
      ],
    },
    {
      key: 3,
      name: '全屏广告',
      desc: 'x掉',
      rules: [
        {
          fastQuery: true,
          activityIds: 'com.huawei.reader.content.impl.main.MainActivity',
          matches:
            '[vid="bottom_advert_dialog_close_image_view" || vid="advert_dialog_close_rl_layout" || vid="iv_ad_composition_close"][clickable=true]',
          snapshotUrls: [
            'https://i.gkd.li/i/36810220',
            'https://i.gkd.li/i/36810224',
            'https://i.gkd.li/i/36810234',
            'https://i.gkd.li/i/36810227',
          ],
          exampleUrls: 'https://e.gkd.li/2d1d6a0e-61fd-454b-9ee5-0f393c3cdef5',
        },
      ],
    },
    {
      key: 4,
      name: '全屏广告-会员弹窗',
      desc: 'x掉',
      rules: [
        {
          fastQuery: true,
          activityIds:
            'com.huawei.reader.purchase.impl.vip.myvip.MyVipActivity',
          matches: '[vid="advert_close_image_view"][clickable=true]',
          snapshotUrls: 'https://i.gkd.li/i/36810240',
          exampleUrls: 'https://e.gkd.li/944bc674-0677-41a0-8222-8040e90b0682',
        },
      ],
    },
    {
      key: 5,
      name: '局部广告-右侧小悬浮窗',
      desc: '点击x掉',
      rules: [
        {
          fastQuery: true,
          activityIds: 'com.huawei.reader.content.impl.main.MainActivity',
          matches: '[vid="advert_pendent_close"][clickable=true]',
          snapshotUrls: 'https://i.gkd.li/i/36810239',
          exampleUrls: 'https://e.gkd.li/479c0240-c87f-4f38-8c5f-77f0ab35917b',
        },
      ],
    },
  ],
});
