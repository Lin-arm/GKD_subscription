import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.jd.app.reader',
  name: '京东读书',
  groups: [
    {
      key: 0,
      name: '开屏广告',
      fastQuery: true,
      matchTime: 10000,
      actionMaximum: 1,
      resetMatch: 'app',
      actionMaximumKey: 104,
      priorityTime: 10000,
      rules: [
        {
          key: 104, //全局开屏-选择器4️⃣
          matches:
            '@View[text=null][clickable=true][childCount=0][visibleToUser=true][width<200 && height<200] -(1,2) FrameLayout[text=null][desc=null][(childCount=1 && parent.childCount>2 && parent.getChild(parent.childCount.minus(1)).name$="TextView") || (childCount=3 && getChild(2).name$="TextView")] >(n+5) [text*="第三方应用" || text*="扭动手机" || text*="点击或上滑" || text*="省钱好物" || text*="扭一扭" || text*="落地页" || text*="三方APP"][visibleToUser=true]',
          exampleUrls:
            'https://m.gkd.li/57941037/6f4561e5-b998-43f9-8848-b6b43d045a3d',
          snapshotUrls: 'https://i.gkd.li/i/14189228',
        },
        {
          key: 1,
          matches: '[vid="mJumpBtn"][visibleToUser=true]',
          exampleUrls: 'https://e.gkd.li/28a83ffc-ba28-4d0e-8f28-b48a4a542f23',
          snapshotUrls: 'https://i.gkd.li/i/16486457',
        },
        {
          key: 2,
          position: {
            left: 'width * 0.9007',
            top: 'width * 0.1603',
          },
          matches: '[vid="animation_view"]',
          exampleUrls:
            'https://m.gkd.li/57941037/ab677b66-4681-4672-a1d6-3b5938e7f374',
          snapshotUrls: 'https://i.gkd.li/i/13264389',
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
      name: '全屏广告-首页弹窗广告',
      matchTime: 10000,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          fastQuery: true,
          activityIds: 'com.jingdong.app.reader.main.ui.JdMainActivity',
          matches: '[vid="mCloseBtn"][visibleToUser=true]',
          exampleUrls: 'https://e.gkd.li/ac85ef54-5180-4740-b12d-608b37ad5502',
          snapshotUrls: 'https://i.gkd.li/i/16486458',
        },
      ],
    },
    {
      key: 3,
      name: '全屏广告-阅读页面弹窗广告',
      rules: [
        {
          activityIds: 'com.jd.read.engine.activity.EngineReaderActivity',
          matches: '[id$="ad_read_close"]',
          snapshotUrls: [
            'https://i.gkd.li/i/12881810',
            'https://i.gkd.li/i/12893631',
          ],
        },
      ],
    },
  ],
});
