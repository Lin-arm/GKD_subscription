import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.huawei.appmarket',
  name: '华为应用市场',
  groups: [
    {
      key: 0,
      name: '开屏广告',
      fastQuery: true,
      matchTime: 10000,
      actionMaximum: 1,
      resetMatch: 'app',
      priorityTime: 10000,
      rules: [
        {
          matches: '[vid="clock_layout"]',
          snapshotUrls: 'https://i.gkd.li/i/15523957',
        },
      ],
    },
    {
      key: 1,
      name: '更新提示',
      fastQuery: true,
      matchTime: 10000,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          activityIds: '.MarketActivity',
          matches: '@[text="以后再说"] + [text="立即更新"]',
          snapshotUrls: 'https://i.gkd.li/i/13228520',
        },
      ],
    },
    {
      key: 3,
      name: '功能类-应用更新页面-点击[查看更多]',
      fastQuery: true,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          activityIds: '.service.appmgr.view.activity.AppUpdateActivity',
          matches: '[text="查看更多"]',
          exampleUrls:
            'https://m.gkd.li/57941037/e2283b1d-3041-49c5-aca2-7c165c83ce37',
          snapshotUrls: 'https://i.gkd.li/i/14738587',
        },
      ],
    },
    {
      key: 4,
      name: '全屏广告-热门应用推荐弹窗',
      desc: '点击[直接进入]',
      fastQuery: true,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          activityIds: 'com.huawei.appgallery.upgraderecommendation.ui.',
          matches: '[text="直接进入" || text="进入主页"][visibleToUser=true]',
          exampleUrls:
            'https://m.gkd.li/57941037/89e6f2eb-b543-4dd8-88ce-6e888d0d8c8a',
          snapshotUrls: [
            'https://i.gkd.li/i/14861810',
            'https://i.gkd.li/i/21231632',
            'https://i.gkd.li/i/24640204',
          ],
        },
      ],
    },
    {
      key: 5,
      name: '局部广告-卡片广告',
      desc: '点击关闭',
      rules: [
        {
          fastQuery: true,
          activityIds: '.MarketActivity',
          matches: '[vid="close_icon"]',
          exampleUrls:
            'https://m.gkd.li/57941037/13a31ae0-10c8-49bc-9154-363498237eff',
          snapshotUrls: 'https://i.gkd.li/i/15523964',
        },
      ],
    },
    {
      key: 6,
      name: '权限提示-通知权限',
      desc: '点击[以后再说]',
      rules: [
        {
          fastQuery: true,
          activityIds:
            'com.huawei.appgallery.jointmessage.jointmessage.impl.activity.NotificationSwitchDialogActivity',
          matches: '[text="以后再说"][visibleToUser=true]',
          exampleUrls: 'https://e.gkd.li/1a0531ef-a18c-483d-8ac9-b50c96c6431d',
          snapshotUrls: 'https://i.gkd.li/i/18328929',
        },
      ],
    },
    {
      key: 7,
      name: '功能类-自动安装应用',
      desc: '①[勾选]已了解风险 ②点击[继续安装/仍然安装] ③点击[完成]',
      fastQuery: true,
      activityIds:
        'com.huawei.appgallery.systeminstalldistservice.riskcheck.ui.activity.InstallDistActivity',
      rules: [
        {
          key: 0,
          name: '①[勾选]已了解风险',
          matches:
            '[vid="hidden_card_checkbox"][checked=false][visibleToUser=true]',
          snapshotUrls: 'https://i.gkd.li/i/18492709',
          exampleUrls: 'https://e.gkd.li/2de4eb7c-964e-4b24-ab5f-1460c7993a0b',
        },
        {
          key: 1,
          name: '①点击[了解风险]',
          matches: '[text="了解风险"][clickable=true]',
          exampleUrls: 'https://e.gkd.li/c00587f9-20d4-42be-9425-3c3a1d8f9387',
          snapshotUrls: 'https://i.gkd.li/i/36618232',
        },

        // 第二段
        {
          key: 20,
          preKeys: [0, 1],
          name: '②点击[继续安装/仍然安装]',
          matches: '[text="继续安装" || text="仍然安装"][clickable=true]',
          snapshotUrls: [
            'https://i.gkd.li/i/18492712',
            'https://i.gkd.li/i/36618233',
          ],
          exampleUrls: [
            'https://e.gkd.li/6b79c349-8071-4598-a337-20a2f02df2f7',
            'https://e.gkd.li/09b1b4a0-c751-429d-b881-816c7e61cbb5',
          ],
        },

        // 第三段
        {
          key: 30,
          preKeys: [20],
          name: '③点击[完成]',
          matches: '[text="完成"][visibleToUser=true]',
          exampleUrls: 'https://e.gkd.li/445fc7d4-8ee3-4f29-a79b-cd4c0d4fd11f',
          snapshotUrls: 'https://i.gkd.li/i/18492760',
        },
      ],
    },
    {
      key: 8,
      name: '功能类-关闭自动更新提示',
      rules: [
        {
          fastQuery: true,
          activityIds: '.service.appmgr.view.activity.AppUpdateActivity',
          matches: [
            '[text="WLAN 闲时自动更新"]',
            '[text="不用了"][clickable=true]',
          ],
          snapshotUrls: 'https://i.gkd.li/i/25933091',
        },
      ],
    },
  ],
});
