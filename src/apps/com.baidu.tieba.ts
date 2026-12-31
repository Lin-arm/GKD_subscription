import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.baidu.tieba',
  name: '百度贴吧',
  groups: [
    {
      key: 0,
      name: '开屏广告',
      matchTime: 10000,
      actionMaximum: 1,
      resetMatch: 'app',
      actionMaximumKey: 0,
      priorityTime: 10000,
      rules: [
        {
          key: 0,
          fastQuery: true,
          matches: 'TextView[text^="跳过"][text.length<=10]',
          snapshotUrls: [
            'https://i.gkd.li/i/12775906',
            'https://i.gkd.li/i/12566191',
            'https://i.gkd.li/i/12870916',
            'https://i.gkd.li/i/13233500',
          ],
        },
        {
          key: 1,
          fastQuery: true,
          anyMatches: [
            '@View[text=null][clickable=true][childCount=0][visibleToUser=true][width<200 && height<200] -(1,2) FrameLayout[text=null][desc=null][(childCount=1 && parent.childCount>2 && parent.getChild(parent.childCount.minus(1)).name$="TextView") || (childCount=3 && getChild(2).name$="TextView")] >(n+5) [text*="第三方应用" || text*="扭动手机" || text*="点击或上滑" || text*="省钱好物" || text*="扭一扭" || text*="落地页" || text*="三方APP"][visibleToUser=true]', //全局开屏-选择器4️⃣
            '@View[text=null][clickable=true][childCount=0][visibleToUser=true][width<200 && height<200] <n FrameLayout[childCount>2 && childCount<6][text=null][desc=null] >(1,2) TextView[index=parent.childCount.minus(1)][childCount=0][visibleToUser=true][width<150 && width>height.times(2)]',
          ],
          snapshotUrls: 'https://i.gkd.li/i/13322227',
        },
        {
          key: 2,
          matches:
            'TextView[text="广告"] - @LinearLayout[clickable=true] > [text="关闭"]',
          snapshotUrls: 'https://i.gkd.li/i/13168386',
        },
        {
          key: 106, //全局开屏-选择器6️⃣
          fastQuery: true,
          matches:
            '@ImageView[visibleToUser=true] < [childCount=1][width<200 && height<200] < ViewGroup[width>=720] <n ViewGroup[id=null][text=null][desc.length=6][childCount>3][parent.desc="virtualNode"] >(3,4,5) [text="广告" || text*="第三方应用" || text*="扭动手机" || text*="点击或上滑" || text*="省钱好物" || text*="扭一扭" || text="向上滑动" || text*="落地页" || text*="三方APP"][visibleToUser=true]',
        },
      ],
    },
    {
      key: 1,
      name: '权限提示-通知权限',
      actionMaximum: 1,
      rules: [
        {
          key: 0,
          fastQuery: true,
          activityIds: '.tblauncher.MainTabActivity',
          matches:
            '@View[clickable=true] < [childCount=2] -2 [text="开启互动消息通知"]',
          snapshotUrls: 'https://i.gkd.li/i/34249649',
          exampleUrls: 'https://e.gkd.li/7fa4aebb-42a7-47f7-bb23-e43fbac7e03b',
        },
        {
          key: 1,
          activityIds: '.pb.pb.main.PbActivity',
          matches:
            '@ImageView[clickable=true] -2 LinearLayout > [visibleToUser=true][text^="打开通知"]',
          snapshotUrls: 'https://i.gkd.li/i/13536170',
        },
        {
          key: 2,
          activityIds: '.immessagecenter.mention.reply.ReplyMeActivity',
          matches: 'TextView[text="开启消息推送"] +2 TextView[text="不开启"]',
          snapshotUrls: 'https://i.gkd.li/i/13675694',
        },
        {
          key: 3,
          activityIds: 'com.baidu.tbadk.browser.TBWebContainerActivity',
          matches: '[text="开启通知"] <n * > [clickable=true][text="暂不开启"]',
          snapshotUrls: [
            'https://i.gkd.li/i/13804455',
            'https://i.gkd.li/i/20918198',
          ],
        },
      ],
    },
    {
      key: 2,
      name: '分段广告-信息流广告',
      desc: '关闭广告、直播推广',
      fastQuery: true,
      forcedTime: 10000,
      activityIds: [
        '.tblauncher.MainTabActivity',
        '.pb.pb.main.PbActivity',
        '.forum.ForumActivity',
        '.LogoActivity',
      ],
      rules: [
        {
          key: 0,
          activityIds: ['.tblauncher.MainTabActivity', '.forum.ForumActivity'],
          matches:
            '@ImageView[clickable=true][visibleToUser=true] <(1,2) LinearLayout <4 RelativeLayout +2 RelativeLayout >2 [text="直播中"]',
          exampleUrls: 'https://e.gkd.li/94be671a-4709-4aa5-b114-d4cfabe0ed9c',
          snapshotUrls: [
            'https://i.gkd.li/i/16595137',
            'https://i.gkd.li/i/16596473',
          ],
        },
        {
          key: 1,
          matches:
            '@FrameLayout[clickable=true][visibleToUser=true] < LinearLayout < RelativeLayout <3 LinearLayout < RelativeLayout + LinearLayout >2 [text$="广告"]',
          exampleUrls: 'https://e.gkd.li/3b2f0906-f620-4fda-a59f-334a9548836e',
          snapshotUrls: [
            'https://i.gkd.li/i/16595127',
            'https://i.gkd.li/i/16595515',
            'https://i.gkd.li/i/16596130',
          ],
        },
        {
          key: 2,
          activityIds: '.pb.pb.main.PbActivity',
          matches:
            '@FrameLayout[clickable=true][visibleToUser=true] < LinearLayout < FrameLayout -(1,2) [text$="广告"]',
          exampleUrls: 'https://e.gkd.li/683d8e48-909e-4c06-9686-9a9778456e78',
          snapshotUrls: [
            'https://i.gkd.li/i/16595120',
            'https://i.gkd.li/i/16595133',
          ],
        },
        {
          key: 3,
          activityIds: '.pb.pb.main.PbActivity',
          matches:
            '@ImageView[clickable=true][visibleToUser=true] -3 [text="直播中"]',
          exampleUrls: 'https://e.gkd.li/ad2f214b-0e2a-400e-9511-d35d7f14c004',
          snapshotUrls: 'https://i.gkd.li/i/16596210',
        },
        {
          key: 4,
          matches:
            'ImageView < @[vid="obfuscated"][clickable=true][childCount=1] -n * < RelativeLayout + FrameLayout >n [text="广告"]',
          exampleUrls: [
            'https://e.gkd.li/0ac82700-02f3-40c6-bf45-b21e365ac84c',
            'https://e.gkd.li/511c57bc-e11a-43b3-b4a3-9b49cf79d509',
          ],
          snapshotUrls: [
            'https://i.gkd.li/i/16595301',
            'https://i.gkd.li/i/16596195',
            'https://i.gkd.li/i/16596775',
            'https://i.gkd.li/i/21524232',
            'https://i.gkd.li/i/21529443',
            'https://i.gkd.li/i/21556758',
            'https://i.gkd.li/i/24520138',
            'https://i.gkd.li/i/25710401',
            'https://i.gkd.li/i/29640762', // ❗无快查,但是一截完快照它就触发了 (等第2次遇到再修)
          ],
        },
        {
          key: 5,
          activityIds: '.pb.pb.main.PbActivity',
          matches:
            '@[clickable=true][visibleToUser=true] <(1,2) RelativeLayout <(1,4) RelativeLayout[childCount>1] >(3,4) [text="广告"]',
          exampleUrls: 'https://e.gkd.li/0d5fea40-44ac-4b47-8b3c-e8388640e37d',
          snapshotUrls: [
            'https://i.gkd.li/i/16595124',
            'https://i.gkd.li/i/16596297',
            'https://i.gkd.li/i/24541094',
          ],
          excludeSnapshotUrls: 'https://i.gkd.li/i/16632851', // [childCount>1] 防止误触
        },
        {
          key: 6,
          activityIds: '.tblauncher.MainTabActivity',
          matches:
            '@ImageView[childCount=0][clickable=true][visibleToUser=true] < LinearLayout[childCount=1] <4 RelativeLayout +3 LinearLayout >4 [text="小游戏"]',
          snapshotUrls: [
            'https://i.gkd.li/i/17943902',
            'https://i.gkd.li/i/18217417',
          ],
        },
        {
          key: 7,
          activityIds: '.tblauncher.MainTabActivity',
          matches:
            'ImageView < @[clickable=true] <2 FrameLayout[childCount=2] -n ViewGroup > [text="广告"]',
          snapshotUrls: [
            'https://i.gkd.li/i/28345921',
            'https://i.gkd.li/i/28432320',
          ],
        },
        {
          key: 8,
          activityIds: '.pb.pb.main.PbActivity',
          matches:
            'ImageView < @[clickable=true][width<82 && height<82] <5 [childCount=5] + [childCount=1] >4 [text="权限" || text="隐私" || text="功能"] -(1,2,3) [text$="有限公司"]',
          snapshotUrls: [
            'https://i.gkd.li/i/28389197',
            'https://i.gkd.li/i/29578950',
          ],
        },
        {
          key: 9,
          activityIds: '.tblauncher.MainTabActivity',
          matches:
            '@ImageView[clickable=true][width<78] <2 [childCount=2] >4 [text="语音中"]',
          snapshotUrls: 'https://i.gkd.li/i/28432229',
        },

        // 第二段
        {
          key: 50,
          preKeys: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
          name: '②点击[不感兴趣]', // 直接结束, 无需第三段
          matches:
            '@View[clickable=true][visibleToUser=true] - [text^="选择不喜欢" || text^="对这条内容不太满意"]',
          exampleUrls: [
            'https://e.gkd.li/67a159e7-59ea-45f6-909c-7a681c4d3838',
            'https://e.gkd.li/5f9ebe98-dfd1-41a4-bb93-b1a45aa00549',
          ],
          snapshotUrls: [
            'https://i.gkd.li/i/16595134',
            'https://i.gkd.li/i/16595511',
            'https://i.gkd.li/i/16595113',
            'https://i.gkd.li/i/36399733',
          ],
        },
        {
          key: 51,
          preKeys: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
          name: '②选一个[理由]',
          matches:
            '[text="已经看过" || text="内容质量差" || text="不感兴趣" || text="广告重复"][clickable=true]',
          snapshotUrls: [
            'https://i.gkd.li/i/26634661', // 已经看过、内容质量差
            'https://i.gkd.li/i/28432358', // 已经看过、内容质量差、不感兴趣
          ],
        },
        {
          key: 52,
          preKeys: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
          name: '②选[不喜欢]该直播',
          matches: '@[clickable=true] >3 [text="不喜欢"]',
          snapshotUrls: [
            'https://i.gkd.li/i/27052244', // [不喜欢] 直播
            'https://i.gkd.li/i/28432247',
          ],
        },

        // 第三段
        {
          key: 100,
          preKeys: [51, 52],
          name: '③点击[确定]',
          matches: '@[clickable=true] - [text^="已选"][text$="理由"]',
          snapshotUrls: 'https://i.gkd.li/i/26934788',
        },
      ],
    },
    {
      key: 3,
      name: '局部广告-首页、推荐列表顶部卡片广告',
      matchTime: 10000,
      actionMaximum: 1,
      activityIds: ['.tblauncher.MainTabActivity', '.frs.FrsActivity'],
      rules: [
        {
          key: 1,
          matches:
            'RelativeLayout[childCount=2] > @RelativeLayout[childCount=1][clickable=true] > ImageView',
          snapshotUrls: 'https://i.gkd.li/i/13060892',
        },
      ],
    },
    {
      key: 4,
      name: '局部广告-游戏类推广',
      desc: '首页,游戏公测/上线等推广,点击x掉',
      fastQuery: true,
      activityIds: '.tblauncher.MainTabActivity',
      rules: [
        {
          key: 0,
          matches:
            '@ImageView <2 [childCount=2] <4 [index=0][childCount=4] +(1,2) FrameLayout > [text*="定档" || text*="预约" || text*="测试"][text*="《"]',
          snapshotUrls: [
            'https://i.gkd.li/i/30164473', //定档
            'https://i.gkd.li/i/30164474', //定档
            'https://i.gkd.li/i/30164475', //测试招募
            'https://i.gkd.li/i/30165036', //预约
            'https://i.gkd.li/i/30346796', //测试
          ],
          exampleUrls: 'https://e.gkd.li/45efc73b-e2e4-4c61-af95-607d500b8ac7',
        },
        {
          key: 1,
          matches:
            '@ImageView <2 [childCount=2] <4 [index=0][childCount=4] +n [childCount>3] > [text="权限" || text="隐私" || text="功能"] -(1,2,3) [text*="有限公司"]',
          snapshotUrls: 'https://i.gkd.li/i/30164269',
          exampleUrls: 'https://e.gkd.li/602291ca-dd06-4116-8252-65fe8d4e610d',
        },
      ],
    },
    {
      key: 7,
      name: '更新提示',
      fastQuery: true,
      // matchTime: 10000,  // 和 resetMatch=app 同时用, 可能会 超出匹配时间
      actionMaximum: 1,
      resetMatch: 'app',
      priorityTime: 10000,
      rules: [
        {
          activityIds: '.UpdateDialog',
          matches: '[text="稍后再说"]',
          snapshotUrls: 'https://i.gkd.li/i/16908501',
        },
      ],
    },
    {
      key: 9,
      name: '全屏广告-弹窗广告',
      matchTime: 10000,
      actionMaximum: 1,
      rules: [
        {
          key: 0,
          fastQuery: true,
          activityIds: '.tblauncher.MainTabActivity',
          matches:
            'TextView[index=1][width<141 && height<141][visibleToUser=true] - [getChild(0).name$="Image"] < View < View < View < WebView < WebView < FrameLayout < [id="android:id/content"]',
          snapshotUrls: 'https://i.gkd.li/i/33748842',
        },
        {
          key: 1,
          name: '点击正下方x关闭',
          activityIds: [
            '.frs.FrsActivity',
            '.tblauncher.MainTabActivity',
            '.LogoActivity',
          ],
          matches:
            '@TextView[vid="obfuscated"][clickable=true][childCount=0][visibleToUser=true] - FrameLayout[childCount=2][getChild(1).text="广告"] < RelativeLayout[childCount=2] < [parent=null]',
          snapshotUrls: [
            'https://i.gkd.li/i/13168383',
            'https://i.gkd.li/i/13322120',
            'https://i.gkd.li/i/13328246',
          ],
        },
        {
          key: 2,
          activityIds: [
            '.tblauncher.MainTabActivity',
            'com.baidu.tbadk.browser.TBWebContainerActivity',
            '.forum.ForumActivity',
          ],
          matches:
            'WebView[text!=null] > View[childCount=1] > View[childCount=3] > @[visibleToUser=true][index=2][width<150]',
          exampleUrls: 'https://e.gkd.li/ac3d88b7-31a2-441f-a4c8-8a73eaec24b9',
          snapshotUrls: [
            'https://i.gkd.li/i/13060891',
            'https://i.gkd.li/i/16703244',
            'https://i.gkd.li/i/34382812',
          ],
          excludeSnapshotUrls: 'https://i.gkd.li/i/29640529', // [width<150]
        },
      ],
    },
    {
      key: 10,
      name: '局部广告-悬浮小广告',
      matchDelay: 500,
      matchTime: 10000,
      actionMaximum: 1,
      activityIds: [
        '.pb.pb.main.PbActivity',
        '.tblauncher.MainTabActivity',
        '.forum.ForumActivity',
      ],
      rules: [
        {
          key: 0,
          fastQuery: true,
          name: '悬浮广告1',
          matches:
            '@[clickable=true][width<108] <2 [width<350][childCount=2] > [text="广告"]',
          snapshotUrls: [
            'https://i.gkd.li/i/16622395',
            'https://i.gkd.li/i/16632851',
            'https://i.gkd.li/i/34523272',
          ],
          excludeSnapshotUrls: 'https://i.gkd.li/i/13327933', // 加 [width<77] 排除
        },
        {
          key: 1,
          name: '悬浮广告2',
          matches:
            'RelativeLayout[childCount=2] >2 ImageView[clickable=true][visibleToUser=true][width<77]',
          snapshotUrls: [
            'https://i.gkd.li/i/14291964',
            'https://i.gkd.li/i/13625336',
            'https://i.gkd.li/i/13627881',
          ],
          excludeSnapshotUrls: 'https://i.gkd.li/i/28344945', // 加 RelativeLayout[childCount=2] 排除
        },
        {
          key: 2,
          name: '评论区左侧悬浮广告',
          activityIds: '.pb.pb.main.PbActivity',
          matches:
            'FrameLayout[getChild(1).getChild(1).text!=null] + @FrameLayout[clickable=true] > LinearLayout[childCount=2] > ImageView + [text="广告"][visibleToUser=true]',
          snapshotUrls: 'https://i.gkd.li/i/13296280',
          excludeSnapshotUrls: 'https://i.gkd.li/i/20361318',
        },
      ],
    },
    {
      key: 11,
      name: '局部广告-[帖子内/吧内]底部悬浮窗',
      fastQuery: true,
      actionMaximum: 1,
      rules: [
        {
          key: 0,
          activityIds: '.pb.pb.main.PbActivity',
          matches:
            '@ImageView[clickable=true][visibleToUser=true] <2 LinearLayout - * > [text$="热议中" || text^="猜你喜欢" || text*="进吧逛逛"]',
          exampleUrls: 'https://e.gkd.li/047ab857-f690-473b-9b18-43369319c5ce',
          snapshotUrls: [
            'https://i.gkd.li/i/16595234',
            'https://i.gkd.li/i/16619736',
            'https://i.gkd.li/i/16647874',
          ],
        },
        {
          key: 1,
          activityIds: '.forum.ForumActivity',
          matches:
            '@ImageView[clickable=true][visibleToUser=true] <2 LinearLayout - * > [text^="关注本吧"]',
          exampleUrls: 'https://e.gkd.li/756c02b5-a72c-4ca4-a05c-a33202e8ecd6',
          snapshotUrls: 'https://i.gkd.li/i/17992981',
        },
      ],
    },
    {
      key: 12,
      name: '功能类-贴吧内签到并关闭弹窗',
      fastQuery: true,
      actionMaximum: 1,
      rules: [
        {
          key: 0,
          name: '贴吧页签到',
          activityIds: '.forum.ForumActivity',
          matches:
            '@TextView[text="签到"][visibleToUser=true] <n View < View <2 View < * < WebView <<(6,7) [id="android:id/content"]',
          snapshotUrls: [
            'https://i.gkd.li/i/15087289',
            'https://i.gkd.li/i/17902156',
            'https://i.gkd.li/i/27051552',
          ],
        },
        {
          key: 1,
          name: '关闭签到成功弹窗',
          action: 'back',
          activityIds: 'com.baidu.tbadk.browser.TBWebContainerActivity',
          matches:
            '@WebView[text="签到弹窗"][visibleToUser=true] < WebView < FrameLayout < LinearLayout < RelativeLayout < [id="android:id/content"]',
          snapshotUrls: [
            'https://i.gkd.li/i/15087327',
            'https://i.gkd.li/i/15881225',
            'https://i.gkd.li/i/27051969',
          ],
        },
      ],
    },
    {
      key: 13,
      name: '局部广告-帖子底部话题卡片',
      desc: '点击关闭',
      actionMaximum: 1,
      rules: [
        {
          fastQuery: true,
          activityIds: '.pb.pb.main.PbActivity',
          matches: '@ImageView[clickable=true] -2 [text="进入话题查看更多"]',
          exampleUrls:
            'https://m.gkd.li/57941037/2fa193f8-5e0e-4f85-b828-eb3e22cb60a3',
          snapshotUrls: 'https://i.gkd.li/i/14586847',
        },
      ],
    },
    {
      key: 14,
      name: '全屏广告-会员弹窗',
      desc: '点击关闭',
      rules: [
        {
          forcedTime: 10000,
          activityIds: [
            '.tblauncher.MainTabActivity',
            'com.baidu.tbadk.browser.TBWebContainerActivity',
          ],
          matches:
            'WebView[text="会员弹窗" || text="一键签到"] >(3,4) TextView + Image[text!=null][childCount=0][visibleToUser=true]',
          exampleUrls:
            'https://m.gkd.li/57941037/dd2f2a00-e9d3-47fa-986d-09ae6180d932',
          snapshotUrls: [
            'https://i.gkd.li/i/14630806',
            'https://i.gkd.li/i/15119439',
            'https://i.gkd.li/i/15119451',
            'https://i.gkd.li/i/16426630',
          ],
        },
      ],
    },
    {
      key: 16,
      name: '局部广告-感兴趣的吧推广',
      desc: '关闭首页、吧内其他贴吧的推广',
      rules: [
        {
          key: 1,
          fastQuery: true,
          activityIds: ['.tblauncher.MainTabActivity', '.forum.ForumActivity'],
          matches:
            '@ImageView[childCount=0][clickable=true][visibleToUser=true] - [text="你可能感兴趣的吧" || text^="本吧的人都在逛"]',
          exampleUrls: 'https://e.gkd.li/bfc13aa1-579f-46f4-beff-64b3f8ec693a',
          snapshotUrls: [
            'https://i.gkd.li/i/16914357',
            'https://i.gkd.li/i/17944680',
            'https://i.gkd.li/i/18218517',
          ],
        },
      ],
    },
  ],
});
