import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.xiachufang',
  name: '下厨房',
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
          matches: '[vid="skip_container"][visibleToUser=true]', // https://github.com/AIsouler/GKD_subscription/issues/749
          exampleUrls: 'https://e.gkd.li/5f3509d5-0b0b-4d79-b0e6-275a591ef2f5',
          snapshotUrls: 'https://i.gkd.li/i/18587428',
        },
        {
          key: 1,
          matches:
            '[text*="跳过"][text.length<10][width<500 && height<300][visibleToUser=true]',
          snapshotUrls: 'https://i.gkd.li/i/19724417',
        },
        {
          key: 2,
          matches:
            '@[text.length<10][text*="跳过"] + * > [text*="跳转"][text$="第三方应用"]',
          snapshotUrls: 'https://i.gkd.li/i/19724959',
          exampleUrls: 'https://e.gkd.li/5c6579f4-77bb-4970-851f-087c2f86d6ad',
        },
        {
          key: 104, //全局开屏-选择器4️⃣
          matches:
            '@View[text=null][clickable=true][childCount=0][visibleToUser=true][width<200 && height<200] -(1,2) FrameLayout[text=null][desc=null][(childCount=1 && parent.childCount>2 && parent.getChild(parent.childCount.minus(1)).name$="TextView") || (childCount=3 && getChild(2).name$="TextView")] >(n+5) [text*="第三方应用" || text*="扭动手机" || text*="点击或上滑" || text*="省钱好物" || text*="扭一扭" || text*="落地页" || text*="三方APP"][visibleToUser=true]',
          snapshotUrls: [
            'https://i.gkd.li/i/27316377',
            'https://i.gkd.li/i/37012765',
          ],
          exampleUrls: 'https://e.gkd.li/e7a1e2b1-5694-40cf-9db4-68983de45a9a',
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
      name: '局部广告-卡片广告',
      fastQuery: true,
      activityIds: '.activity.recipe.RecipeDetailActivity',
      rules: [
        {
          key: 1,
          matches:
            '[vid="ad_close" || vid="jad_feed_close" || vid="icon_close"][clickable=true]',
          snapshotUrls: [
            'https://i.gkd.li/i/13348710', // [id$="ad_close"]
            'https://i.gkd.li/i/13363079', // [id$="jad_feed_close"]
            'https://i.gkd.li/i/28334762', // icon_close
          ],
        },
        {
          key: 2,
          matches:
            '@ImageView[clickable=true][width<115] + [text*="应用"][text*="隐私协议"][text.length>10]',
          snapshotUrls: 'https://i.gkd.li/i/34166241',
        },
        {
          key: 3,
          matches: '@[clickable=true] > [text="不感兴趣"]',
          snapshotUrls: 'https://i.gkd.li/i/13454534',
        },
        {
          key: 4,
          matches:
            '@[name$="ImageView" || clickable=true][width<68] < [childCount=1] <n * <n * >(1,2,3) [text^="立即" || text^="马上" || text*="下载" || text*="了解" || text*="查看" || text*="领取" || text$="小程序"][visibleToUser=true]',
          snapshotUrls: [
            'https://i.gkd.li/i/13484117',
            'https://i.gkd.li/i/18249193',
            'https://i.gkd.li/i/25508978',
            'https://i.gkd.li/i/28316307',
          ],
          exampleUrls: 'https://e.gkd.li/f9b63d84-3363-4330-93b9-156d6f3d3d32',
        },
        {
          key: 6,
          matches:
            'ImageView < @[clickable=true] < ViewGroup <2 [childCount=2] <(2,3) [getChild(0).name$="TextView"] <(1,2) [childCount=2] >4 [text="广告"]',
          snapshotUrls: [
            'https://i.gkd.li/i/28316136',
            'https://i.gkd.li/i/28316257',
            'https://i.gkd.li/i/28316307', // 子key4
          ],
        },
      ],
    },
    {
      key: 2,
      name: '其他-厨房问卷',
      desc: '点击关闭',
      rules: [
        {
          fastQuery: true,
          activityIds: '.activity.recipe.RecipeDetailActivity',
          matches: '@[clickable=true][desc="关闭"] - [text^="厨房问卷"]',
          snapshotUrls: 'https://i.gkd.li/i/13363042',
        },
      ],
    },
    {
      key: 3,
      name: '功能类-评论区自动展开更多回复',
      rules: [
        {
          fastQuery: true,
          activityIds: '.activity.recipe.RecipeDetailActivity',
          matches: '[vid="expand_more_comment"][clickable=true]',
          snapshotUrls: 'https://i.gkd.li/i/36310418',
          exampleUrls: 'https://e.gkd.li/b6641583-ab59-42e0-abef-cadb21aad0e6',
        },
      ],
    },
  ],
});
