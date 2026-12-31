import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'me.zhouzhuo810.zznote',
  name: '小周便签',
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
          matches: '@[vid^="btn_next_"] - [vid="native_ad_container"]',
          snapshotUrls: [
            'https://i.gkd.li/i/12798528',
            'https://i.gkd.li/i/14662294',
          ],
        },
        {
          key: 1,
          matches:
            '[text*="跳过"][text.length<10][width<500 && height<300][visibleToUser=true]',
          snapshotUrls: [
            'https://i.gkd.li/i/13800235',
            'https://i.gkd.li/i/16115850',
          ],
        },
        {
          key: 104, //全局开屏-选择器4️⃣
          matches:
            '@View[text=null][clickable=true][childCount=0][visibleToUser=true][width<200 && height<200] -(1,2) FrameLayout[text=null][desc=null][(childCount=1 && parent.childCount>2 && parent.getChild(parent.childCount.minus(1)).name$="TextView") || (childCount=3 && getChild(2).name$="TextView")] >(n+5) [text*="第三方应用" || text*="扭动手机" || text*="点击或上滑" || text*="省钱好物" || text*="扭一扭" || text*="落地页" || text*="三方APP"][visibleToUser=true]',
          snapshotUrls: 'https://i.gkd.li/i/16118464',
        },
        {
          key: 106, //全局开屏-选择器6️⃣
          matches:
            '@ImageView[visibleToUser=true] < [childCount=1][width<200 && height<200] < ViewGroup[width>=720] <n ViewGroup[id=null][text=null][desc.length=6][childCount>3][parent.desc="virtualNode"] >(3,4,5) [text="广告" || text*="第三方应用" || text*="扭动手机" || text*="点击或上滑" || text*="省钱好物" || text*="扭一扭" || text="向上滑动" || text*="落地页" || text*="三方APP"][visibleToUser=true]',
        },
      ],
    },
  ],
});
