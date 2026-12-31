import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.kuangxiangciweimao.novel',
  name: '刺猬猫阅读',
  // 快查根模板: `[id="app"] <<2 WebView <<4 [id="android:id/content"]`
  groups: [
    {
      key: 0,
      name: '开屏广告',
      fastQuery: true,
      matchTime: 10000,
      actionMaximum: 1,
      resetMatch: 'app',
      actionMaximumKey: 0,
      priorityTime: 10000,
      rules: [
        {
          key: 0,
          matches:
            '[text*="跳过"][text.length<10][width<500 && height<300][visibleToUser=true]',
          exampleUrls: 'https://e.gkd.li/fda4f30d-877f-4131-ba56-b6a69e3b7e0c',
          snapshotUrls: 'https://i.gkd.li/i/16893223',
        },
        {
          key: 1,
          matches: '[vid="mTasksView"]',
          snapshotUrls: 'https://i.gkd.li/i/13056248',
        },
        {
          key: 104, //全局开屏-选择器4️⃣
          matches:
            '@View[text=null][clickable=true][childCount=0][visibleToUser=true][width<200 && height<200] -(1,2) FrameLayout[text=null][desc=null][(childCount=1 && parent.childCount>2 && parent.getChild(parent.childCount.minus(1)).name$="TextView") || (childCount=3 && getChild(2).name$="TextView")] >(n+5) [text*="第三方应用" || text*="扭动手机" || text*="点击或上滑" || text*="省钱好物" || text*="扭一扭" || text*="落地页" || text*="三方APP"][visibleToUser=true]',
          exampleUrls: 'https://e.gkd.li/8359b29b-b99e-4b6e-b748-a10a9f17005c',
          snapshotUrls: [
            'https://i.gkd.li/i/16901867',
            'https://i.gkd.li/i/16899125',
          ],
        },
        {
          key: 106, //全局开屏-选择器6️⃣
          matches:
            '@ImageView[visibleToUser=true] < [childCount=1][width<200 && height<200] < ViewGroup[width>=720] <n ViewGroup[id=null][text=null][desc.length=6][childCount>3][parent.desc="virtualNode"] >(3,4,5) [text="广告" || text*="第三方应用" || text*="扭动手机" || text*="点击或上滑" || text*="省钱好物" || text*="扭一扭" || text="向上滑动" || text*="落地页" || text*="三方APP"][visibleToUser=true]',
        },
      ],
    },
    {
      key: 2,
      name: '功能类-自动签到',
      desc: '点击[签到]',
      fastQuery: true,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          activityIds: '.activity.frame.MainFrameActivity',
          matches: 'Button[text="签到"]',
          snapshotUrls: 'https://i.gkd.li/i/16897712',
        },
      ],
    },
    {
      key: 3,
      name: '全屏广告-Sigmob[广告商]',
      fastQuery: true,
      activityIds: 'com.sigmob.sdk.base.common.PortraitTransparentAdActivity',
      rules: [
        {
          key: 0,
          name: '跳过按钮',
          matches:
            '@[text="跳过"][visibleToUser=true] <<(5-n) [id="ad_area"] <<2 * -> View[index=parent.childCount.minus(1)][getChild(1).text="广告"] <n [id="app"] <<2 WebView <<4 [id="android:id/content"]',
          snapshotUrls: 'https://i.gkd.li/i/35687946',
          exampleUrls: 'https://e.gkd.li/89a22351-7897-4ab2-8583-c5e84a6460d4',
        },
        {
          key: 1,
          name: 'x按钮',
          matches:
            '@TextView[width<105 && height<105][text=""] - [text="反馈"][visibleToUser=true] < [id="ad_area"] <<2 * -> View[index=parent.childCount.minus(1)][getChild(1).text="广告"] <n [id="app"] <<2 WebView <<4 [id="android:id/content"]',
          snapshotUrls: [
            'https://i.gkd.li/i/35688301', // 倒计时ing...
            'https://i.gkd.li/i/35688041',
          ],
          exampleUrls: 'https://e.gkd.li/454ff9fe-ba54-41ca-9e7e-7d1e5536d630',
        },
      ],
    },
    {
      key: 4,
      name: '功能类-自动关闭看视频领奖励',
      desc: '检测[^观看视频 & $奖励] -> [下次再看]',
      rules: [
        {
          fastQuery: true,
          activityIds: '.activity.my.mission.MissionActivity',
          matches:
            '[text^="观看视频"][text$="奖励"][visibleToUser=true] +2 * > LinearLayout > TextView[text="下次再看"][clickable=true]',
          snapshotUrls: 'https://i.gkd.li/i/35688580',
          exampleUrls: 'https://e.gkd.li/42091f52-373e-49dd-b445-e4979f2dfb5b',
        },
      ],
    },
  ],
});
