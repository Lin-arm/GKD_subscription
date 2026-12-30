import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.chaozh.iReaderFree',
  name: '掌阅',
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
          action: 'clickCenter', // clickNode无效
          matches:
            '[name!$="ViewGroup"] > [text*="跳过"][text.length<10][width<500 && height<300][visibleToUser=true]',
          exampleUrls: 'https://e.gkd.li/84df4bd7-bdf9-4b34-bb3c-57dfe9c09454',
          snapshotUrls: [
            'https://i.gkd.li/i/23046697',
            'https://i.gkd.li/i/23186001',
          ],
        },
        {
          key: 104, //全局开屏-选择器4️⃣
          matches:
            '@View[text=null][clickable=true][childCount=0][visibleToUser=true][width<200 && height<200] -(1,2) FrameLayout[text=null][desc=null][(childCount=1 && parent.childCount>2 && parent.getChild(parent.childCount.minus(1)).name$="TextView") || (childCount=3 && getChild(2).name$="TextView")] >(n+5) [text*="第三方应用" || text*="扭动手机" || text*="点击或上滑" || text*="省钱好物" || text*="扭一扭" || text*="落地页" || text*="三方APP"][visibleToUser=true]',
          snapshotUrls: 'https://i.gkd.li/i/24635516',
        },
        {
          key: 106, //全局开屏-选择器6️⃣
          matches:
            '@ImageView[visibleToUser=true] < [childCount=1][width<200 && height<200] < ViewGroup[width>=720] <n ViewGroup[id=null][text=null][desc.length=6][childCount>3][parent.desc="virtualNode"] >(3,4,5) [text="广告" || text*="第三方应用" || text*="扭动手机" || text*="点击或上滑" || text*="省钱好物" || text*="扭一扭" || text="向上滑动" || text*="落地页" || text*="三方APP"][visibleToUser=true]',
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
          activityIds: 'com.zhangyue.iReader.bookshelf.ui.ActivityBookShelf',
          matches: '[vid="dialog_public_top_bar_title_close"]',
          snapshotUrls: 'https://i.gkd.li/i/16549332',
        },
      ],
    },
  ],
});
