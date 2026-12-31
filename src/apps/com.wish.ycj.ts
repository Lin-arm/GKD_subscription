import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.wish.ycj',
  name: '云成绩',
  groups: [
    {
      key: 1,
      name: '开屏广告',
      fastQuery: true,
      matchTime: 10000,
      actionMaximum: 1,
      actionMaximumKey: 0,
      resetMatch: 'app',
      priorityTime: 10000,
      rules: [
        {
          key: 0,
          matches:
            '[text*="跳过"][clickable=true][text.length<10][width<500 && height<300]',
          snapshotUrls: [
            'https://i.gkd.li/i/35751241',
            'https://i.gkd.li/i/35751246',
          ],
        },
        {
          key: 1,
          matches: '[vid="sdm_myoffer_splash_skip_area"][clickable=true]',
          snapshotUrls: [
            'https://i.gkd.li/i/35784484',
            'https://i.gkd.li/i/35847204', // text*="跳过" 不支持快查
          ],
        },
        {
          key: 104, //全局开屏-选择器4️⃣
          matches:
            '@View[text=null][clickable=true][childCount=0][visibleToUser=true][width<200 && height<200] -(1,2) FrameLayout[text=null][desc=null][(childCount=1 && parent.childCount>2 && parent.getChild(parent.childCount.minus(1)).name$="TextView") || (childCount=3 && getChild(2).name$="TextView")] >(n+5) [text*="第三方应用" || text*="扭动手机" || text*="点击或上滑" || text*="省钱好物" || text*="扭一扭" || text*="落地页" || text*="三方APP"][visibleToUser=true]',
          snapshotUrls: 'https://i.gkd.li/i/35850701',
        },
        {
          key: 106, //全局开屏-选择器6️⃣
          matches:
            '@ImageView[visibleToUser=true] < [childCount=1][width<200 && height<200] < ViewGroup[width>=720] <n ViewGroup[id=null][text=null][desc.length=6][childCount>3][parent.desc="virtualNode"] >(3,4,5) [text="广告" || text*="第三方应用" || text*="扭动手机" || text*="点击或上滑" || text*="省钱好物" || text*="扭一扭" || text="向上滑动" || text*="落地页" || text*="三方APP"][visibleToUser=true]',
          snapshotUrls: 'https://i.gkd.li/i/35778200',
        },
        {
          key: 4,
          matches:
            '@TextView[text="跳过"] < View <3 View < WebView < WebView < [vid="ptgAdvertLayout"]',
          snapshotUrls: 'https://i.gkd.li/i/35778201',
        },
        {
          key: 5,
          position: {
            left: 'width * -3.068',
            top: 'height * 0.4492',
          },
          excludeMatches: [
            '[text*="跳过"]', //排除key0
            'WebView[childCount>0] < WebView < [vid="ptgAdvertLayout"]', //排除key4
          ],
          matches: '@[vid="ptg_ad_logo"] > [text="广告"][visibleToUser=true]',
          snapshotUrls: 'https://i.gkd.li/i/35751243',
        },
      ],
    },
  ],
});
