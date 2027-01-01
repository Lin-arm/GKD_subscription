import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'cn.kuwo.player',
  name: '酷我音乐',
  groups: [
    {
      key: 1,
      name: '全屏广告-酷我会员日弹窗',
      fastQuery: true,
      matchTime: 10000,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          activityIds: '.activities.MainActivity',
          matches: '[vid="iv_business_personal_dia_close"]',
          snapshotUrls: 'https://i.gkd.li/i/13974483', //无vid旧快照
        },
      ],
    },
    {
      key: 2,
      name: '全屏广告-开通会员弹窗',
      desc: '关闭首页弹出的「开通会员畅听VIP海量曲库」弹窗',
      matchRoot: true,
      matchTime: 10000,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          activityIds: '.activities.MainActivity',
          // 弹窗由 WebView 渲染，关闭按钮 X 无 id/text/desc，借用同一父节点下的标题文字定位
          matches:
            '@TextView[text=""][index=0][childCount=0][visibleToUser=true] < [childCount>5] > [text="开通会员畅听VIP海量曲库"]',
          snapshotUrls: 'https://i.gkd.li/i/37069059',
        },
      ],
    },
  ],
});
