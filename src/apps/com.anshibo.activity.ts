import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.anshibo.activity',
  name: '车e兴',
  groups: [
    {
      key: 1,
      name: '开屏广告',
      fastQuery: true,
      matchTime: 10000,
      actionMaximum: 1,
      actionMaximumKey: 104,
      resetMatch: 'app',
      priorityTime: 10000,
      rules: [
        {
          key: 104, //全局开屏-选择器4️⃣
          matches:
            '@View[text=null][clickable=true][childCount=0][visibleToUser=true][width<200 && height<200] -(1,2) FrameLayout[text=null][desc=null][(childCount=1 && parent.childCount>2 && parent.getChild(parent.childCount.minus(1)).name$="TextView") || (childCount=3 && getChild(2).name$="TextView")] >(n+5) [text*="第三方应用" || text*="扭动手机" || text*="点击或上滑" || text*="省钱好物" || text*="扭一扭" || text*="落地页" || text*="三方APP"][visibleToUser=true]',
          exampleUrls: 'https://e.gkd.li/7f58925f-39dd-40c3-a8f1-f6e5268eced4',
          snapshotUrls: 'https://i.gkd.li/i/18046569',
          excludeSnapshotUrls: 'https://i.gkd.li/i/18047812', // 全局规则 key: 1 在此提前触发消耗次数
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
