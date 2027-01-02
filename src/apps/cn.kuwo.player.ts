import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'cn.kuwo.player',
  name: '酷我音乐',
  groups: [
    {
      key: 1,
      name: '全屏广告',
      fastQuery: true,
      matchTime: 16000,
      actionMaximum: 3,
      resetMatch: 'app',
      activityIds: '.activities.MainActivity',
      rules: [
        {
          key: 0,
          name: '酷我会员日弹窗',
          matches: '[vid="iv_business_personal_dia_close"]',
          snapshotUrls: 'https://i.gkd.li/i/13974483', //无vid旧快照
        },
        {
          key: 1,
          name: '开通会员弹窗',
          matches:
            '[text*="开通会员"][visibleToUser=true] -n @TextView[vid=null][text=""][desc=null][width.minus(height)<10 && height.minus(width)<10] < [childCount>5] < * <2 View <<(6-n) [vid="webView"]',
          // [width.minus(height)<10 && height.minus(width)<10] 比对容器长宽是否为正方形
          snapshotUrls: 'https://i.gkd.li/i/37069059',
          exampleUrls: 'https://e.gkd.li/382adbf7-5e16-4958-ad7d-ca94e2b9cc86',
        },
      ],
    },
  ],
});
