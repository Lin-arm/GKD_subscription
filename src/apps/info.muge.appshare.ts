import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'info.muge.appshare',
  name: 'AppShare',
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
          key: 0, //全局开屏-选择器4️⃣
          matches:
            '@View[text=null][clickable=true][childCount=0][visibleToUser=true][width<200 && height<200] -(1,2) FrameLayout[text=null][desc=null][(childCount=1 && parent.childCount>2 && parent.getChild(parent.childCount.minus(1)).name$="TextView") || (childCount=3 && getChild(2).name$="TextView")] >(n+6) [text*="第三方应用" || text*="扭动手机" || text*="点击或上滑" || text*="省钱好物" || text*="扭一扭" || text*="落地页" || text*="三方APP"][visibleToUser=true]',
          snapshotUrls: [
            'https://i.gkd.li/i/13842826',
            'https://i.gkd.li/i/13939089',
            'https://i.gkd.li/i/14260635',
            'https://i.gkd.li/i/36844508',
            'https://i.gkd.li/i/36844510',
          ],
        },
        {
          key: 1,
          matches:
            '@[clickable=true][height<100] - [text*="跳过"][text.length<10]',
          snapshotUrls: 'https://i.gkd.li/i/14553551',
        },
        {
          key: 2,
          matches:
            '@[clickable=true][width<130 && height<130] <(1,2) [childCount=2] >2 [text="跳过"][visibleToUser=true]',
          snapshotUrls: [
            'https://i.gkd.li/i/15269380',
            'https://i.gkd.li/i/15285908',
            'https://i.gkd.li/i/15520277',
            'https://i.gkd.li/i/28050329',
          ],
        },
        {
          key: 3,
          matches:
            '@ImageView[width<138 && height<138] < * < ViewGroup +(2,3) [childCount=1] >2 [text="广告"][visibleToUser=true]',
          snapshotUrls: [
            'https://i.gkd.li/i/28050314',
            'https://i.gkd.li/i/28050323',
          ],
        },
      ],
    },
    {
      key: 1,
      name: '局部广告-卡片广告',
      desc: '点击关闭',
      rules: [
        {
          key: 0,
          fastQuery: true,
          activityIds: [
            '.view.app.detail.AppDetailActivity',
            '.view.app.detail.v4.AppDetailV4Activity',
            '.view.search.v4.SearchActivity',
          ],
          matches:
            'FrameLayout[childCount=5] > @FrameLayout[childCount=1][visibleToUser=true][width<50 && height<50] > ImageView[childCount=0] <<n [vid="adContainer" || vid="adView" || vid="cardAd"]',
          snapshotUrls: [
            'https://i.gkd.li/i/14382413', // 应用详情页
            'https://i.gkd.li/i/25124086', // 应用详情页
            'https://i.gkd.li/i/25124059', // 搜索页
          ],
        },
        {
          key: 1,
          fastQuery: true,
          activityIds: '.MainActivity',
          matches:
            '@[clickable=true][width<90] < FrameLayout -2 * >3 [text="广告"]',
          snapshotUrls: 'https://i.gkd.li/i/26870176', // 搜索页
        },
        {
          key: 2,
          fastQuery: true,
          activityIds: '.MainActivity',
          matches:
            '@[name$="ImageView" || clickable=true][width<90 && height<78] < FrameLayout[childCount=1] <3 FrameLayout[childCount>2] <<(9,11) ViewFactoryHolder <4 View[childCount>2] <<5 [id="android:id/content"]',
          snapshotUrls: 'https://i.gkd.li/i/26870429', // 搜索页
        },
      ],
    },
    {
      key: 2,
      name: '功能类-自动签到',
      desc: '①点击[签到] ②点击[我知道了]',
      fastQuery: true,
      rules: [
        {
          key: 0,
          activityIds: '.view.main.MainActivity',
          matches: '[text="签到"][vid="tvSign"]',
          snapshotUrls: 'https://i.gkd.li/i/13931265',
          excludeSnapshotUrls: 'https://i.gkd.li/i/22319703', // 排除首页的 [text="签到"][vid=null] 按钮
        },
        {
          key: 1,
          activityIds: '.MainActivity',
          matches:
            '@[clickable=true][width>height] > [clickable=false][text="签到"]',
          snapshotUrls: [
            'https://i.gkd.li/i/24376300',
            'https://i.gkd.li/i/36766669',
          ],
          excludeSnapshotUrls: 'https://i.gkd.li/i/24563260', //用 [width>height] 排除
        },

        // 第二段
        {
          key: 20,
          preKeys: [0],
          activityIds: '.view.main.MainActivity',
          matches:
            '[vid="tvClose"][text="我知道了" || text="确定"][clickable=true][visibleToUser=true]',
          snapshotUrls: [
            'https://i.gkd.li/i/13931279', //确定
            'https://i.gkd.li/i/20259829', //我知道了
            'https://i.gkd.li/i/25125005', //我知道了
          ],
        },
        {
          key: 21,
          preKeys: [1],
          activityIds: '.MainActivity',
          matches: '@[clickable=true] > [childCount=0][text="我知道了"]',
          snapshotUrls: [
            'https://i.gkd.li/i/24376307',
            'https://i.gkd.li/i/36766675',
          ],
        },
      ],
    },
    {
      key: 3,
      name: '分段广告',
      desc: '点击关闭-点击不感兴趣',
      rules: [
        {
          key: 0,
          fastQuery: true,
          activityIds: '.view.app.detail.AppDetailActivity',
          matches:
            '@[clickable=true][width<100] < [desc^="dislike"] -2 * >3 [text="广告"][visibleToUser=true]',
          exampleUrls:
            'https://m.gkd.li/57941037/3bc12aa2-7673-4261-9e3d-7e1605b22847',
          snapshotUrls: 'https://i.gkd.li/i/13758909',
        },
        {
          key: 1,
          fastQuery: true,
          activityIds: '.view.app.detail.AppDetailActivity',
          matches:
            'FrameLayout[childCount=3] >2 WebView >6 @View[visibleToUser=true] > Image <<n [vid="adContainer"]',
          exampleUrls:
            'https://m.gkd.li/57941037/fefece63-2ec2-413c-a292-4583d58478fe',
          snapshotUrls: 'https://i.gkd.li/i/14160959',
        },
        {
          key: 2,
          fastQuery: true,
          activityIds: '.MainActivity',
          matches:
            '@View[clickable=true][childCount=0][visibleToUser=true] < FrameLayout[desc^="dislike"] <n * > FrameLayout >n [text="广告"]',
          exampleUrls: 'https://e.gkd.li/00bf6a60-c461-4970-bb73-b063376cbafd',
          snapshotUrls: [
            'https://i.gkd.li/i/24541497',
            'https://i.gkd.li/i/24551719',
            'https://i.gkd.li/i/24612011',
            'https://i.gkd.li/i/24612129',
          ],
        },
        {
          key: 3,
          activityIds: '.MainActivity',
          excludeMatches: '[text="热门搜索"][visibleToUser=true]', // 搜索页误触键盘，排除匹配搜索页
          matches:
            'ViewFactoryHolder FrameLayout[childCount=5] > FrameLayout[childCount=1] > ImageView[childCount=0][id=null][desc=null][width<60 && height<60]',
          exampleUrls: 'https://e.gkd.li/1dfab1f2-f3d3-4f42-b421-d504083337c0',
          snapshotUrls: 'https://i.gkd.li/i/24541525',
          excludeSnapshotUrls: 'https://i.gkd.li/i/24612044',
        },
        {
          key: 4,
          activityIds: '.MainActivity',
          matches:
            '@Image[id=null][desc=null][width<60][visibleToUser=true] < View -2 View >3 [text="广告"]',
          snapshotUrls: 'https://i.gkd.li/i/25484564',
        },

        {
          preKeys: [0, 1, 2, 3],
          fastQuery: true,
          activityIds: ['.view.app.detail.AppDetailActivity', '.MainActivity'],
          matches: '@[clickable=true] >(1,2) [text="不感兴趣"]',
          exampleUrls:
            'https://m.gkd.li/57941037/27a5eebc-a55a-466e-85f3-7642c23b4b3d',
          snapshotUrls: [
            'https://i.gkd.li/i/14161009',
            'https://i.gkd.li/i/24612850',
          ],
        },
      ],
    },
    {
      key: 4,
      name: '全屏广告-弹窗广告',
      desc: '广告展示率低于20%时出现的广告',
      rules: [
        {
          key: 0,
          fastQuery: true,
          matches: 'View[vid="v_jump"][clickable=true]',
          exampleUrls:
            'https://m.gkd.li/57941037/6b1d7b37-edd7-499f-a8b0-ecba24ef2c44',
          snapshotUrls: 'https://i.gkd.li/i/14181146',
        },
        {
          key: 1,
          fastQuery: true,
          activityIds: '.view.main.MainActivity',
          matches:
            '@ImageView[childCount=0][text=null][desc=null][id=null][visibleToUser=true][width<90 && height<90] < FrameLayout[childCount=1][text=null][desc=null][id=null] <2 FrameLayout[childCount=5] + FrameLayout[childCount=2] > [text^="立即" || text$="详情" || text^="了解" || text="去逛逛" || text="去微信看看" || text$="应用" || text="进入小程序" || text="领取优惠" || text="跳转微信"]',
          exampleUrls: 'https://e.gkd.li/f89eea71-55f0-4c27-a4b0-79ac5296becd',
          snapshotUrls: 'https://i.gkd.li/i/15209619',
        },
        {
          key: 2,
          activityIds:
            'com.bytedance.sdk.openadsdk.stub.activity.Stub_Standard_Portrait_Activity',
          matches:
            '[text="反馈"] <n * > @View[childCount=1][index=0 || index=1] > Image[text=""]',
          exampleUrls:
            'https://m.gkd.li/57941037/155fdf95-1f5a-4bf3-a8e7-161e6bfe7bbf',
          snapshotUrls: [
            'https://i.gkd.li/i/15209618',
            'https://i.gkd.li/i/15282994',
          ],
        },
        {
          key: 3,
          fastQuery: true,
          activityIds: '.view.main.MainActivity',
          matches:
            '@ImageView[childCount=0][text=null][desc=null][id=null][visibleToUser=true][width<90 && height<90] < FrameLayout[childCount=1][text=null][desc=null][id=null][parent.childCount>3] <n FrameLayout >(2,3) [text^="立即" || text$="详情" || text^="了解" || text="去微信看看" || text$="应用" || text="进入小程序" || text="领取优惠" || text="跳转微信"]',
          exampleUrls: 'https://e.gkd.li/b4d9d653-a4ad-4e4f-a8f5-30b1485547b5',
          snapshotUrls: 'https://i.gkd.li/i/15211765',
        },
        {
          key: 4,
          fastQuery: true,
          activityIds: '.MainActivity',
          matches:
            '@ImageView < FrameLayout - * >2 [text^="立即" || text$="详情" || text^="了解" || text="去微信看看" || text$="应用" || text="进入小程序" || text="领取优惠" || text="跳转微信"][visibleToUser=true]',
          snapshotUrls: 'https://i.gkd.li/i/26151106',
          exampleUrls: 'https://e.gkd.li/2fc699c4-e377-4a54-b798-17f831f5a9f7',
        },
        {
          key: 5,
          name: '应用详情弹窗-x掉',
          fastQuery: true,
          activityIds: 'com.byazt.fl.Stub_Standard_Activity_T',
          matches:
            '@ImageView[text=null][clickable=true] + [text="应用详情"][visibleToUser=true]',
          snapshotUrls: 'https://i.gkd.li/i/26277526',
        },
      ],
    },
    {
      key: 5,
      name: '通知提示-公告弹窗',
      desc: '点击[收到]',
      fastQuery: true,
      matchTime: 10000,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          activityIds: '.view.main.MainActivity',
          matches: '[vid="tvSure"][clickable=true]',
          exampleUrls:
            'https://m.gkd.li/57941037/8b782da0-1501-4839-a19b-92209b4d2723',
          snapshotUrls: 'https://i.gkd.li/i/14345476',
        },
      ],
    },
    {
      key: 6,
      name: '功能类-自动点击[使用浏览器打开]',
      desc: '下载文件页面',
      rules: [
        {
          fastQuery: true,
          activityIds: '.view.browser.DownloadBrowserActivity',
          matches: '[text="浏览器打开"]',
          exampleUrls:
            'https://m.gkd.li/57941037/aae3c59c-8eac-452c-984e-84ee9b97e986',
          snapshotUrls: 'https://i.gkd.li/i/14792822',
        },
      ],
    },
    {
      key: 7,
      name: '更新提示',
      matchTime: 10000,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          fastQuery: true,
          activityIds: '.view.main.MainActivity',
          matches: '@[vid="tvCancel"] + [vid="tvUpdate"][visibleToUser=true]',
          snapshotUrls: 'https://i.gkd.li/i/25123777',
        },
      ],
    },
    {
      key: 8,
      name: '功能类-自动进入应用更新界面',
      desc: '点击[右下角火箭图标]',
      matchTime: 10000,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          fastQuery: true,
          activityIds: 'info.muge.appshare.MainActivity',
          matches:
            'Button - [desc="应用更新"] < @View[clickable=true] <5 View < View < View < View < ComposeView < [id="android:id/content"]',
          snapshotUrls: 'https://i.gkd.li/i/32435116',
          exampleUrls: 'https://e.gkd.li/362e7d1e-d4a4-4a27-90ca-b53af995d9f8',
        },
      ],
    },
  ],
});
