import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.chinamobile.mcloud',
  name: '中国移动云盘',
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
          key: 1,
          activityIds: '.client.ui.setting.UpgradeActivity',
          matches: ['[text="发现新版本"]', '[vid="bn_cancel"]'],
          snapshotUrls: 'https://i.gkd.li/i/14297700',
        },
      ],
    },
    {
      key: 2,
      name: '全屏广告-弹窗广告',
      rules: [
        {
          key: 0,
          fastQuery: true,
          matchTime: 10000,
          actionMaximum: 1,
          resetMatch: 'app',
          activityIds: [
            '.client.ui.MenuActivity',
            '.client.ui.CustomScanActivity',
            'com.mcloud.login.ui.ConfirmLoginTvActivity',
          ],
          matches: '[vid="iv_close" || vid="gmp_bottom_close_btn"]',
          snapshotUrls: [
            'https://i.gkd.li/i/13627826', // iv_close
            'https://i.gkd.li/i/14549523',
            'https://i.gkd.li/i/14732062',
            'https://i.gkd.li/i/36983119', // gmp_bottom_close_btn
          ],
        },
        {
          key: 1,
          fastQuery: true,
          activityIds: '.client.ui.MenuActivity',
          matches:
            '@Image[clickable=true] < View -3 [text="马上领取"] < View < View < View < WebView < WebView < FrameLayout < [id="android:id/content"]',
          snapshotUrls: 'https://i.gkd.li/i/13627832',
        },
      ],
    },
    {
      key: 3,
      name: '局部广告-悬浮广告',
      rules: [
        {
          key: 0,
          fastQuery: true,
          actionMaximum: 1,
          resetMatch: 'app',
          activityIds: '.client.ui.MenuActivity',
          matches: '[vid="iv_logo"] + [vid="iv_close"]',
          snapshotUrls: 'https://i.gkd.li/i/13627834',
        },
      ],
    },
    {
      key: 4,
      name: '全屏广告-请求开启自动备份弹窗',
      desc: '点击关闭',
      rules: [
        {
          fastQuery: true,
          activityIds: '.client.ui.MenuActivity',
          matches:
            '[text="开启自动备份"] +4 [text="暂不设置"][visibleToUser=true]',
          snapshotUrls: 'https://i.gkd.li/i/13627830',
        },
      ],
    },
    {
      key: 5,
      name: '权限提示-通知权限',
      desc: '点击关闭',
      fastQuery: true,
      matchTime: 10000,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          activityIds: '.client.ui.MenuActivity',
          matches: '[vid="btn_push_notice_close_dialog"]',
          snapshotUrls: 'https://i.gkd.li/i/14882447',
        },
      ],
    },
    {
      key: 6,
      name: '评价提示',
      fastQuery: true,
      activityIds: '.client.ui.MenuActivity',
      rules: [
        {
          key: 0,
          name: '我的->[横幅气泡]',
          matches:
            '[text*="评价"] <<(6-n) WebView + [vid="ivClose"][clickable=true]',
          snapshotUrls: 'https://i.gkd.li/i/36983818',
          exampleUrls: 'https://e.gkd.li/cbf70d28-63cb-4811-afd9-debc00a50393',
        },
      ],
    },
  ],
});
