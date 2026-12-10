import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.tencent.mm',
  name: '微信',
  groups: [
    {
      key: 0,
      name: '分段广告-朋友圈广告',
      desc: '警告⚠️：该规则有可能会误触，请谨慎开启',
      activityIds: [
        '.plugin.sns.ui.SnsTimeLineUI',
        '.plugin.sns.ui.improve.ImproveSnsTimelineUI',
        '.plugin.profile.ui.ContactInfoUI',
      ],
      rules: [
        {
          key: 0,
          name: '①点击[广告]',
          fastQuery: true,
          matches:
            '@LinearLayout[clickable=true] > [text="广告" || text="廣告" || text="Sponsored"][visibleToUser=true]',
          snapshotUrls: [
            'https://i.gkd.li/i/13000395',
            'https://i.gkd.li/i/12905837',
            'https://i.gkd.li/i/13791200',
            'https://i.gkd.li/i/16568338',
          ],
        },
        {
          key: 1,
          name: '①坐标点击[广告]',
          fastQuery: true,
          actionDelay: 300,
          position: {
            left: 'width * 0.9223',
            top: 'height * 0.5',
          },
          anyMatches: [
            '@LinearLayout >2 [text="广告"][visibleToUser=false]',
            '[index=parent.childCount.minus(1)] >5 [getChild(0).desc$="的头像"] >2 LinearLayout[childCount=2][getChild(0).getChild(0).text!=null][getChild(1).visibleToUser=false]',
          ],
          snapshotUrls: [
            'https://i.gkd.li/i/14783802',
            'https://i.gkd.li/i/15531539',
            'https://i.gkd.li/i/19665911',
          ],
          excludeSnapshotUrls: [
            'https://i.gkd.li/i/19717709', // 加 [getChild(0).getChild(0).text!=null] 排除误触评论区
            'https://i.gkd.li/i/27969204', // [index=parent.childCount.minus(1)] 排除误触评论区后还继续误触
          ],
        },
        {
          key: 2,
          name: '①单击[广告]',
          matches:
            '[getChild(0).desc$="的头像"] >2 [childCount=2] > LinearLayout[text=null][clickable=true][childCount=0][index=1]',
          snapshotUrls: [
            'https://i.gkd.li/i/14647413',
            'https://i.gkd.li/i/19633571',
          ],
        },

        // 预留key
        // 第二段
        {
          preKeys: [0, 1, 2],
          key: 25,
          name: '②点击[关闭]',
          fastQuery: true,
          anyMatches: [
            '[text^="关闭" || text*="Close" || text="關閉此廣告"][clickable=true][visibleToUser=true]', //1
            '@LinearLayout[clickable=true] > [text="关闭该广告" || text*="Close"][visibleToUser=true]', //2
            '@LinearLayout[index=1][clickable=true] <2 * < * - [text*="广告"]', //3
            '@[text="关闭该广告"] -2 [text^="对这条广告不感兴趣"][visibleToUser=true]', //4
          ],
          snapshotUrls: [
            //1
            'https://i.gkd.li/i/13926578',
            'https://i.gkd.li/i/15531274',
            'https://i.gkd.li/i/14207480',
            'https://i.gkd.li/i/15137016',
            'https://i.gkd.li/i/13791202',
            //2
            'https://i.gkd.li/i/14783820',
            'https://i.gkd.li/i/15284966',
            //3
            'https://i.gkd.li/i/14647839',
            'https://i.gkd.li/i/19666176',
            //4
            'https://i.gkd.li/i/19633486',
          ],
        },

        // 预留key
        // 第三段
        {
          preKeys: [25],
          key: 50,
          name: '③点击[关闭]',
          matches:
            '[text="直接关闭" || text="Close" || text="关闭广告"][clickable=true]',
          snapshotUrls: [
            'https://i.gkd.li/i/12663984',
            'https://i.gkd.li/i/12905846',
            'https://i.gkd.li/i/14647940',
            'https://i.gkd.li/i/14783534',
          ],
          excludeSnapshotUrls: 'https://i.gkd.li/i/28927197', // [text="关闭该广告"] , 这是第二段的,用[text*="关闭"]会点击错, https://github.com/Lin-arm/GKD_subscription/issues/194
        },

        // 预留key
        // 第四段
        {
          preKeys: [50],
          key: 75,
          name: '④点击[确认]',
          fastQuery: true,
          matches:
            '@[text="确认"][visibleToUser=true] -2 [text="不感兴趣原因"]',
          snapshotUrls: 'https://i.gkd.li/i/14647940',
        },

        // 第五段: 误触后的操作
        {
          key: 100,
          preKeys: [1], // 子key1 用坐标点击容易误触
          name: '⑤误触后-按[返回键]', // 进入其它界面时按下[返回键]
          action: 'back',
          fastQuery: true,
          matchRoot: true,
          actionDelay: 50,
          excludeActivityIds: [
            // 这是正常朋友圈的 ActivityId, 排除
            '.plugin.sns.ui.SnsTimeLineUI',
            '.plugin.sns.ui.improve.ImproveSnsTimelineUI',
            '.plugin.profile.ui.ContactInfoUI',
          ],
          activityIds: [], // 匹配其它因误触而进入的界面
          matches: '[parent=null]',
        },
        {
          key: 101,
          preKeys: [1],
          name: '⑤误触右上角-点击[取消]',
          fastQuery: true,
          matches: '@LinearLayout[clickable=true] > [text="取消"]',
          snapshotUrls: 'https://i.gkd.li/i/27366025', // 误触右上角发朋友圈
        },
      ],
    },
    {
      key: 1,
      name: '功能类-微信设备快捷登录',
      desc: '自动点击[登录]Win/Mac/平板/手表等客户端',
      fastQuery: true,
      matchTime: 10000,
      actionMaximum: 1,
      rules: [
        {
          activityIds: [
            '.plugin.webwx.ui.ExtDeviceWXLoginUI',
            '.ui.LauncherUI',
          ],
          matches:
            'RelativeLayout[vid!=null][left!=0] > ImageView[width = height] + TextView[text^="登录" || text^="登入" || text^="Log in to Weixin for"][visibleToUser=true] +n * > Button[text="登录" || text="登入" || text="Log In"][visibleToUser=true]',
          snapshotUrls: [
            'https://i.gkd.li/i/13522625', // zh_CN
            'https://i.gkd.li/i/13522577',
            'https://i.gkd.li/i/22356438', // En_US
            'https://i.gkd.li/i/25315046', // zh_TW
            'https://i.gkd.li/i/25815630', // Linux_zh_CN
            'https://i.gkd.li/i/32761015', // 平板
          ],
          exampleUrls: 'https://e.gkd.li/4434dd75-1c9c-4c4a-a6fb-47490b751ec4',
        },
      ],
    },
    {
      key: 2,
      name: '功能类-自动授权登录',
      desc: '自动允许使用头像昵称等',
      fastQuery: true,
      actionMaximum: 1,
      rules: [
        {
          key: 0,
          activityIds: [
            '.plugin.base.stub.UIEntryStub',
            '.ui.LauncherUI',
            '.plugin.webview.ui.tools.MMWebViewUI',
            '.plugin.webview.ui.tools.SDKOAuthUI',
          ],
          matches: [
            '[text^="获取你的" || text^="取得你的" || text^="你的昵称"]',
            '[text="允许" || text="允許"]',
          ],
          snapshotUrls: [
            'https://i.gkd.li/i/12663602',
            'https://i.gkd.li/i/13065462',
            'https://i.gkd.li/i/15271716',
            'https://i.gkd.li/i/16972565',
            'https://i.gkd.li/i/19496823',
          ],
        },
        {
          preKeys: [0],
          activityIds: '.plugin.webview.ui.tools.SDKOAuthOtherUI',
          matches: [
            '[text="申请获得"][visibleToUser=true]',
            '[text="允许"][visibleToUser=true]',
          ],
          snapshotUrls: 'https://i.gkd.li/i/24560465',
        },
      ],
    },
    {
      key: 4,
      name: '功能类-微信读书网页版扫码登录自动授权',
      matchTime: 10000,
      actionMaximum: 1,
      activityIds: '.plugin.webview.ui.tools.MMWebViewUI',
      rules: [
        {
          key: 1,
          matches: '[text="微信读书网页版"] +3 Button[text="登 录"]',
          snapshotUrls: 'https://i.gkd.li/i/12506197',
        },
        {
          preKeys: [1],
          key: 2,
          action: 'back',
          matches: '[text="登录成功"]',
          snapshotUrls: 'https://i.gkd.li/i/12506201',
        },
      ],
    },
    {
      key: 5,
      name: '功能类-自动领取红包',
      desc: '自动领取私聊红包,群聊红包',
      fastQuery: true,
      rules: [
        {
          key: 1,
          name: '点击别人发的红包',
          activityIds: [
            '.ui.LauncherUI',
            '.ui.chatting.variants.ChattingMainUI',
          ],
          matches:
            'LinearLayout[childCount=1] >2 @FrameLayout[clickable=true] >3 [childCount=1] <2 LinearLayout +(1,2) RelativeLayout > [text="微信红包"]',
          snapshotUrls: [
            'https://i.gkd.li/i/18134826',
            'https://i.gkd.li/i/24347101',
            'https://i.gkd.li/i/26586606',
          ],
          excludeSnapshotUrls: [
            'https://i.gkd.li/i/18134823', // 自己发的， LinearLayout[childCount=1] 区分
            'https://i.gkd.li/i/18134833', // 已领取的， getChild(1).childCount=1 区分
          ],
        },
        {
          preKeys: [1],
          key: 2,
          name: '点击红包-开',
          matchRoot: true,
          activityIds: '.plugin.luckymoney.ui.LuckyMoney',
          matches:
            '@Button[desc="开" || desc="開"] -(2,3) LinearLayout >2 [text$="红包" || text$="紅包"]',
          snapshotUrls: [
            'https://i.gkd.li/i/18134828',
            'https://i.gkd.li/i/21177180',
            'https://i.gkd.li/i/25901145',
            'https://i.gkd.li/i/25315061', //zh_TW
          ],
          excludeSnapshotUrls: 'https://i.gkd.li/i/12567698', // 金币动画的快照
        },
        {
          preKeys: [1, 2],
          name: '从红包结算界面返回',
          activityIds: '.plugin.luckymoney.ui.LuckyMoney',
          matches:
            '@ImageView[desc="返回"] +n LinearLayout >8 [text$="红包" || text$="紅包"]',
          snapshotUrls: [
            'https://i.gkd.li/i/18134829',
            'https://i.gkd.li/i/18135031',
            'https://i.gkd.li/i/23825631',
            'https://i.gkd.li/i/24414957',
            'https://i.gkd.li/i/25315062', //zh_TW
          ],
        },
      ],
    },
    {
      key: 6,
      name: '功能类-自动[关闭]已抢完的红包',
      desc: '点击x掉',
      rules: [
        {
          fastQuery: true,
          activityIds: '.plugin.luckymoney.ui.LuckyMoneyNewReceiveUI',
          matches:
            '@[desc="关闭"] - [visibleToUser=true] >3 [text^="手慢了"][text*="红包"][text.length<15]',
          snapshotUrls: 'https://i.gkd.li/i/33950144',
          exampleUrls: 'https://e.gkd.li/4786186b-49ab-44e5-b3b1-c3b78db4802b',
        },
      ],
    },
    {
      key: 7,
      name: '功能类-自动[选中]发送原图',
      desc: '自动选中底部中间的发送原图，可手动取消勾选',
      fastQuery: true,
      actionMaximum: 1,
      actionMaximumKey: 1,
      activityIds: [
        '.plugin.gallery.ui.AlbumPreviewUI', //A
        '.plugin.gallery.ui.ImagePreviewUI', //B
        '.plugin.picker.LocalMediaPickerUI', //C
        '.plugin.picker.preview.LocalMediaPreviewUI', //D
      ],
      rules: [
        {
          key: 1,
          matches:
            '@[clickable=true][desc^="未选中" || desc^="未選定" || desc^="Unselected"] + [text="原图" || text="原圖" || text="Full Image"][visibleToUser=true]',
          snapshotUrls: [
            'https://i.gkd.li/i/16987145', //A [desc^="未选中"] + [text="原图"]
            'https://i.gkd.li/i/16987144', //B [desc^="未选中"] + [text="原图"]
          ],
          excludeSnapshotUrls: [
            'https://i.gkd.li/i/16987147', //A [desc^="已选中"]
            'https://i.gkd.li/i/27852606', //A [desc^="Selected"]
          ],
        },
        {
          key: 2,
          matches:
            '@[clickable=true] > [checkable=true][checked=false] + [text="原图" || text="原圖" || text="Full Image"][visibleToUser=true]',
          snapshotUrls: [
            'https://i.gkd.li/i/32857934', //C [text="原图"]
            'https://i.gkd.li/i/33297749', //D [text="原图"]
          ],
          exampleUrls: [
            'https://e.gkd.li/150dd5c1-6425-4d36-b4a2-b42a9f27c40c',
            'https://e.gkd.li/d46da56a-5382-4714-bcfd-89856f9aa309',
          ],
        },
        {
          key: 3, //兜底,无快查
          matches:
            '[clickable=true][desc^="未选中" || desc^="未選定" || desc^="Unselected"][!(desc*="选择")][text=null]',
          snapshotUrls: [
            'https://i.gkd.li/i/27852612', //A [desc^="Unselected"]
            'https://i.gkd.li/i/19625049', //A [desc^="未选中"]
          ],
          excludeSnapshotUrls: [
            'https://i.gkd.li/i/16987141', //B 用 [text=null] 排除误触
            'https://i.gkd.li/i/29746331', //B 用 [!(desc*="选择")] 排除误触
          ],
        },
      ],
    },
    {
      key: 9,
      name: '功能类-自动查看原图',
      desc: '自动点击底部左侧[查看原图]按钮',
      activityIds: ['.ui.chatting.gallery.ImageGalleryUI', '.ui.LauncherUI'],
      rules: [
        {
          key: 0,
          fastQuery: true,
          anyMatches: [
            'Button[text^="查看"][text!$="0K"][clickable=true][visibleToUser=true]',
            'Button[clickable=true][text^="查看"][text!$="0K"][visibleToUser=true]',
          ],
          exampleUrls:
            'https://m.gkd.li/57941037/6bb9e68a-43f5-4482-96b1-899cc86fef32',
          snapshotUrls: [
            'https://i.gkd.li/i/13523031',
            'https://i.gkd.li/i/17698956',
            'https://i.gkd.li/i/19515095',
            'https://i.gkd.li/i/19645122', // 无法快速查询
          ],
          excludeSnapshotUrls: 'https://i.gkd.li/i/34987211', // 0Kb原图
        },
        {
          key: 1,
          matches:
            '[text^="原图"][text!$="0K"][clickable=true][visibleToUser=true]',
          snapshotUrls: 'https://i.gkd.li/i/25009442',
        },
      ],
    },
    {
      key: 10,
      name: '开屏广告-微信小程序',
      fastQuery: true,
      matchTime: 10000,
      forcedTime: 10000,
      // actionMaximum: 1, // 经常需要点2次，首次点击过早大概率跳不过
      priorityTime: 10000,
      activityIds: [
        '.plugin.appbrand.ui.AppBrandUI',
        '.plugin.appbrand.launching.AppBrandLaunchProxyUI',
        '.plugin.appbrand.ui.AppBrandPluginUI',
      ],
      rules: [
        {
          key: 0,
          actionDelay: 800, // 过早点击首次大概率跳不过
          matches: [
            '[text="广告" || text="廣告"][visibleToUser=true]',
            '[text="跳过" || text="跳過"][visibleToUser=true]',
          ],
          snapshotUrls: [
            'https://i.gkd.li/i/12785183',
            'https://i.gkd.li/i/13306883',
            'https://i.gkd.li/i/13407275',
            'https://i.gkd.li/i/15108441',
            'https://i.gkd.li/i/32969391',
          ],
        },
        {
          key: 1,
          matchRoot: true,
          actionCd: 500,
          matches:
            '@TextView[text*="跳过"][text.length<10][height<150] <<(25-n) FrameLayout[childCount=2] <(1,2) * < [id="android:id/content"]',
          snapshotUrls: [
            'https://i.gkd.li/i/26677309',
            'https://i.gkd.li/i/26747393',
          ],
        },
      ],
    },
    {
      key: 11,
      name: '功能类-网页版文件传输助手扫码自动授权',
      desc: '点击[打开]',
      rules: [
        {
          fastQuery: true,
          matchTime: 10000,
          actionMaximum: 1,
          activityIds: [
            '.ui.LauncherUI',
            '.plugin.webwx.ui.ExtDeviceWXLoginUI',
          ],
          matches: '[text="打开网页版文件传输助手"] + * > Button[text="打开"]',
          snapshotUrls: [
            'https://i.gkd.li/i/12793745',
            'https://i.gkd.li/i/36177050',
          ],
          exampleUrls: 'https://e.gkd.li/7396ef17-7a30-4291-bdf8-e4116e2cc81f',
        },
      ],
    },
    {
      key: 17,
      name: '青少年模式',
      fastQuery: true,
      matchTime: 20000,
      actionMaximum: 1,
      activityIds: ['.plugin.finder.', '.ui.LauncherUI'],
      rules: [
        {
          key: 0,
          matches:
            '@[text="我知道了"][index=parent.childCount.minus(1)] <n LinearLayout > [text^="为呵护未成年人健康成长"][visibleToUser=true]',
          snapshotUrls: [
            'https://i.gkd.li/i/13538145',
            'https://i.gkd.li/i/13575195',
            'https://i.gkd.li/i/14735456',
            'https://i.gkd.li/i/14896723',
            'https://i.gkd.li/i/18135103',
            'https://i.gkd.li/i/19683937',
          ],
        },
        {
          key: 1,
          matches:
            '@[text="不再提醒"][clickable=true] <2 [index=parent.childCount.minus(1)] -n [text^="为呵护未成年人健康成长"][visibleToUser=true]',
          snapshotUrls: 'https://i.gkd.li/i/24796791',
        },
      ],
    },
    {
      key: 18,
      name: '功能类-青少年模式自动点击验证密码',
      desc: '点击“验证密码”以申请临时访问',
      matchTime: 10000,
      actionMaximum: 1,
      rules: [
        {
          key: 0,
          fastQuery: true,
          activityIds: '.plugin.teenmode.ui.AuthorizationRequestUI',
          matches: '@LinearLayout[childCount=2] > TextView[text="验证密码"]',
          snapshotUrls: 'https://i.gkd.li/i/13588338',
        },
        {
          key: 1,
          activityIds: '.plugin.webview.ui.tools.MMWebViewUI',
          matches: 'View[desc="验证密码"][clickable=true]',
          snapshotUrls: 'https://i.gkd.li/i/13631987',
        },
      ],
    },
    {
      key: 19,
      name: '功能类-订阅号-展开更早的消息',
      rules: [
        {
          key: 0,
          fastQuery: true,
          activityIds: '.plugin.brandservice.ui.timeline.BizTimeLineUI',
          matches: '@[clickable=true] > [text="展开更早的消息"]',
          snapshotUrls: 'https://i.gkd.li/i/13790550',
        },
        {
          key: 1,
          matches: '[desc="展开更早的消息"]',
          snapshotUrls: 'https://i.gkd.li/i/13790949',
        },
      ],
    },
    {
      key: 22,
      name: '功能类-开启青少年模式后的每日验证',
      desc: '点击"验证密码"',
      rules: [
        {
          action: 'clickCenter', //坐标点击 (clickNode点击不生效)
          activityIds: '.plugin.webview.ui.tools.MMWebViewUI',
          matches:
            'WebView[childCount=6] View[index=4] > [text="验证密码"][clickable=true]',
          snapshotUrls: 'https://i.gkd.li/i/14050004',
        },
      ],
    },
    {
      key: 25,
      name: '局部广告-订阅号消息-推荐文章',
      desc: '点击关闭',
      rules: [
        {
          activityIds:
            '.plugin.brandservice.ui.flutter.BizFlutterTLFlutterViewActivity',
          matches:
            'View[childCount=2] > View[desc$="推​荐​" || desc$="推​薦​"][childCount=3] > ImageView[index=2][clickable=true][visibleToUser=true]',
          snapshotUrls: 'https://i.gkd.li/i/14392392',
        },
      ],
    },
    {
      key: 26,
      name: '功能类-付款后自动点击完成/返回商家',
      fastQuery: true,
      rules: [
        {
          key: 0,
          activityIds: '.framework.app.UIPageFragmentActivity',
          matches:
            '[vid="kinda_button_impl_wrapper"][desc="完成" || desc="返回商家"]',
          exampleUrls:
            'https://m.gkd.li/57941037/a5177d9d-6745-443f-baf5-af57153430d8',
          snapshotUrls: [
            'https://i.gkd.li/i/14662147', // 返回商家
            'https://i.gkd.li/i/14399355', // 完成
            'https://i.gkd.li/i/24157874',
            'https://i.gkd.li/i/33430797',
          ],
          excludeSnapshotUrls: 'https://i.gkd.li/i/14532946',
        },
        {
          key: 1,
          versionCode: { minimum: 2980 },
          activityIds: [
            '.plugin.lite.ui.WxaLiteAppTransparentLiteUI',
            '.plugin.lite.ui.WxaLiteAppLiteUI',
            '.plugin.lite.ui.WxaLiteAppPayTransparentLiteUI',
          ],
          matches:
            '@Button[desc="完成" || desc="返回商家" || desc="Done"][visibleToUser=true] -n [desc="支付成功"] < * <<6 FrameLayout <<3 [id="android:id/content"]',
          exampleUrls: 'https://e.gkd.li/e7acbb38-c602-4ea4-88ec-7604c3aeae06',
          snapshotUrls: [
            'https://i.gkd.li/i/24141842', // 返回商家
            'https://i.gkd.li/i/29681932', // 完成
            'https://i.gkd.li/i/31693084', // 完成
            'https://i.gkd.li/i/33480728', // 返回商家
          ],
        },
      ],
    },
    {
      key: 27,
      name: '功能类-收款后自动[返回]',
      desc: '已收款,点击左上角退出该界面',
      rules: [
        {
          fastQuery: true,
          activityIds: '.plugin.remittance.ui.RemittanceDetailUI',
          matches: [
            '[text*="已收款"] + [text^="¥"]',
            '[vid="actionbar_up_indicator"][clickable=true]',
          ],
          snapshotUrls: 'https://i.gkd.li/i/31040687',
          exampleUrls: 'https://e.gkd.li/49b2d5ee-74a4-48e2-818a-8d3ef4c98930',
        },
      ],
    },
    {
      key: 28,
      name: '分段广告-订阅号消息-视频推荐',
      desc: '点击[X]-点击[不喜欢此类视频]-点击[确定]',
      activityIds:
        '.plugin.brandservice.ui.flutter.BizFlutterTLFlutterViewActivity',
      rules: [
        {
          key: 0,
          name: '点击[X]',
          matches:
            '[desc="订阅号消息"] +3 View >2 [visibleToUser=true] - View >3 ImageView[index=2][clickable=true]',
          exampleUrls:
            'https://m.gkd.li/57941037/b777c0b1-f8ed-4712-afd6-2e1a72243475',
          snapshotUrls: 'https://i.gkd.li/i/14436176',
        },
        {
          preKeys: 0,
          key: 1,
          name: '点击[不喜欢此类视频]',
          matches: '[desc="不喜欢此类视频"][clickable=true]',
          exampleUrls:
            'https://m.gkd.li/57941037/39e8b378-9b55-4838-92af-b28f04402ca4',
          snapshotUrls: 'https://i.gkd.li/i/14444654',
        },
        {
          preKeys: 1,
          key: 2,
          name: '点击[确定]',
          matches: '[desc="确定"][clickable=true]',
          exampleUrls:
            'https://m.gkd.li/57941037/590eb619-9987-4edf-98a8-17146ffeda10',
          snapshotUrls: 'https://i.gkd.li/i/14436190',
        },
      ],
    },
    {
      key: 29,
      name: '功能类-解锁 Windows 微信',
      desc: '点击[解锁]',
      rules: [
        {
          fastQuery: true,
          activityIds: '.plugin.webwx.ui.WebWXUnlockUI',
          anyMatches: [
            '[text="解锁" || text="解鎖"][clickable=true][visibleToUser=true]',
            '@[text="解锁" || text="解鎖"][clickable=true] < LinearLayout -2 [text^="解锁" || text="解鎖"][visibleToUser=true]',
          ],
          exampleUrls:
            'https://m.gkd.li/57941037/85bb6dcd-0d04-46c1-af14-6e4b57ff4dca',
          snapshotUrls: [
            'https://i.gkd.li/i/14490116',
            'https://i.gkd.li/i/23688962',
          ],
        },
      ],
    },
    {
      key: 30,
      name: '全屏广告-文档页面-腾讯文档APP弹窗',
      desc: '点击关闭',
      rules: [
        {
          fastQuery: true,
          activityIds: '.plugin.webview.ui.tools.MMWebViewUI',
          matches:
            '@TextView[clickable=true] + * > [visibleToUser=true][text^="使用 APP"] <<n [id="android:id/content"]',
          exampleUrls:
            'https://m.gkd.li/57941037/2228f99e-e0a1-4915-864f-d60e3d8580a6',
          snapshotUrls: 'https://i.gkd.li/i/14533286',
        },
      ],
    },
    {
      key: 31,
      name: '分段广告-订阅号消息-推荐阅读',
      desc: '点击关闭',
      activityIds:
        '.plugin.brandservice.ui.flutter.BizFlutterTLFlutterViewActivity',
      rules: [
        {
          key: 0,
          matches:
            'View > Button > View[desc$="推​荐​"] > ImageView[index=1][clickable=true][visibleToUser=true]',
          exampleUrls:
            'https://m.gkd.li/101449500/5b815528-1ca2-4016-930e-a3cfb4e5e7ea',
          snapshotUrls: 'https://i.gkd.li/i/14548701',
        },
        {
          preKeys: [0],
          key: 1,
          matches: '[desc="不看此类内容"]',
          snapshotUrls: 'https://i.gkd.li/i/14549566',
        },
        {
          preKeys: [1],
          key: 2,
          matches: '[desc="确定"]',
          snapshotUrls: 'https://i.gkd.li/i/14549567',
        },
      ],
    },
    {
      key: 32,
      name: '权限提示-权限申请弹窗',
      desc: '点击取消',
      matchTime: 10000,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          fastQuery: true,
          activityIds: '.pluginsdk.permission.PermissionActivity',
          matches: ['[text="权限申请"]', '[text="取消"]'],
          exampleUrls:
            'https://m.gkd.li/57941037/43632b72-d389-4fe7-9708-dac78e900679',
          snapshotUrls: 'https://i.gkd.li/i/14645385',
        },
      ],
    },
    {
      key: 34,
      name: '功能类-付款时自动点击[支付]',
      actionMaximum: 1,
      rules: [
        {
          key: 0,
          fastQuery: true,
          activityIds: '.framework.app.UIPageFragmentActivity',
          matches:
            'ViewGroup + ViewGroup > ViewGroup > [vid="kinda_button_impl_wrapper"][desc="支付"]',
          snapshotUrls: [
            'https://i.gkd.li/i/15144570',
            'https://i.gkd.li/i/15144571',
            'https://i.gkd.li/i/15360745',
            'https://i.gkd.li/i/24157875',
          ],
        },
        {
          key: 1,
          matchRoot: true,
          forcedTime: 100000, // https://github.com/AIsouler/GKD_subscription/issues/1486
          versionCode: { minimum: 2960 },
          activityIds: '.plugin.lite.ui.WxaLiteAppTransparentLiteUI',
          matches:
            '[desc^="付款方式"] + Button[desc="支付"][visibleToUser=true]',
          snapshotUrls: 'https://i.gkd.li/i/23746748',
        },
      ],
    },
    {
      key: 35,
      name: '分段广告-公众号文章内广告',
      desc: '注意⚠️：该规则有概率误触，请谨慎开启',
      activityIds: [
        '.plugin.brandservice.ui.timeline.preload.ui.TmplWebView', //调整为TmplWebView, 同时兼容多种ID
        '.plugin.webview.ui.tools.fts.MMSosWebViewUI',
        '.plugin.webview.ui.tools.MMWebViewUI',
      ],
      rules: [
        {
          key: 0,
          excludeMatches: [
            // 防止在第二段、第三段出现时触发，防止在文章末尾广告关闭后触发
            '[text="不感兴趣" || text="与我无关" || text="感谢你的反馈"][visibleToUser=true]',
          ],
          matches:
            '@View[childCount<5][bottom<2000] > [text^="广告"][text.length<4][visibleToUser=true]', // 某些微信版本上该节点的`clickable=false`
          exampleUrls: [
            'https://e.gkd.li/e73bb653-cc79-455c-958b-38aff6687c37',
            'https://e.gkd.li/5915f80b-66b9-4441-9d36-3caa3fe1be58',
          ],
          snapshotUrls: [
            'https://i.gkd.li/i/12642232', // ui.TmplWebViewMMUI
            'https://i.gkd.li/i/13199281', // ui.TmplWebViewTooLMpUI
            'https://i.gkd.li/i/14006180', // .plugin.webview.ui.tools.fts.MMSosWebViewUI
            'https://i.gkd.li/i/17093010', // .plugin.webview.ui.tools.MMWebViewUI
            'https://i.gkd.li/i/16796663', // 内容尾部广告
            'https://i.gkd.li/i/16796725', // 内容中部广告
            'https://i.gkd.li/i/16798663', // clickable=false
            'https://i.gkd.li/i/15198455', // 无id
            'https://i.gkd.li/i/17276697', // text="广告 "，有空格
          ],
          excludeSnapshotUrls: [
            'https://i.gkd.li/i/15198464', // 防止在文章末尾广告关闭后误触
          ],
        },
        {
          // 第二段-有“关闭此广告”按钮，则直接关闭该广告
          preKeys: [0],
          key: 20,
          matches: '[text="关闭此广告"][visibleToUser=true]',
          snapshotUrls: [
            'https://i.gkd.li/i/16796729', // 内容中部广告
            'https://i.gkd.li/i/17113565', // 在某些情况下，点击“不感兴趣”会导致无法执行下一步操作，因此点击“关闭此广告”
          ],
        },
        {
          // 第二段-无“关闭此广告”按钮，则点击“不感兴趣”，需继续执行第三段
          preKeys: [0],
          key: 25,
          excludeMatches: [
            '[text="感谢你的反馈"][visibleToUser=true]',
            '[text="关闭此广告"][visibleToUser=true]',
          ],
          matches: '[text="不感兴趣"][visibleToUser=true]', // 为确保能够关闭尾部广告，此处点击“不感兴趣”而非“关闭此广告”
          snapshotUrls: [
            'https://i.gkd.li/i/16796666', // 内容尾部广告
            'https://i.gkd.li/i/16798661', // clickable=false
            'https://i.gkd.li/i/15198459', // 无id
          ],
          excludeSnapshotUrls: [
            'https://i.gkd.li/i/15061424', // 使用excludeMatches防止在文章末尾广告关闭后误触'
            'https://i.gkd.li/i/16796729', // 内容中部广告，若同时存在“关闭此广告”与“不感兴趣”，则点击前者
          ],
        },
        {
          // 第三段
          preKeys: [25],
          key: 50,
          matches: '[text="与我无关"][visibleToUser=true]',
          snapshotUrls: [
            'https://i.gkd.li/i/16796674', // 内容尾部广告
            'https://i.gkd.li/i/16796732', // 内容中部广告
            'https://i.gkd.li/i/16798658', // clickable=false
            'https://i.gkd.li/i/15198461', // 无id
          ],
        },
      ],
    },
    {
      key: 36,
      name: '功能类-自动点击[查看原视频]',
      rules: [
        {
          fastQuery: true,
          activityIds: '.ui.chatting.gallery.ImageGalleryUI',
          matches: '[text^="查看原视频"][visibleToUser=true]',
          exampleUrls: 'https://e.gkd.li/5332aff9-05bb-4b44-b832-5e2d9b1c1270',
          snapshotUrls: 'https://i.gkd.li/i/16833732',
        },
      ],
    },
    {
      key: 37,
      name: '全屏广告-小程序弹窗广告',
      desc: '点击关闭',
      matchTime: 20000,
      // actionMaximum: 1,
      actionCd: 300, // 有时候需要点击多次
      actionDelay: 300, // 过早触发有概率无效
      rules: [
        {
          fastQuery: true,
          activityIds: '.plugin.appbrand.ui.AppBrandUI',
          excludeMatches: '[text="跳过" || text="跳過"][visibleToUser=true]', // 防止提前触发
          matches:
            '@ImageView[visibleToUser=true][childCount=0][text=null] < FrameLayout[childCount=1] < FrameLayout[childCount=1] <2 FrameLayout[childCount=2] - FrameLayout >4 [text="广告"]',
          exampleUrls: 'https://e.gkd.li/d2b12af6-c204-4da7-8553-4765ef8b8c31',
          snapshotUrls: [
            'https://i.gkd.li/i/13459614',
            'https://i.gkd.li/i/16943989',
            'https://i.gkd.li/i/16920797',
          ],
          excludeSnapshotUrls: 'https://i.gkd.li/i/16958795',
        },
      ],
    },
    {
      key: 38,
      name: '功能类-自动语音转文字',
      desc: '点击语音旁边的转文字',
      rules: [
        {
          fastQuery: true,
          activityIds: [
            '.ui.LauncherUI',
            '.ui.chatting.ChattingUI',
            '.ui.chatting.variants.ChattingMainUI',
          ],
          matches:
            '@RelativeLayout[clickable=true] -2 FrameLayout >2 [desc^="语音" && desc$="未播放"] + [text^="0" || text^="1" || text^="2" || text^="3" || text^="4" || text^="5" || text^="6" || text^="7" || text^="8" || text^="9"]',
          snapshotUrls: [
            'https://i.gkd.li/i/18135057',
            'https://i.gkd.li/i/24989479',
          ],
          excludeSnapshotUrls: 'https://i.gkd.li/i/18135054',
        },
      ],
    },
    {
      key: 39,
      name: '功能类-语音/视频通话呼入10秒后自动点击接听',
      rules: [
        {
          matchTime: 15000,
          actionDelay: 10000,
          activityIds: ['.plugin.voip.ui.VideoActivity', '.ui.LauncherUI'],
          matches: 'Button[desc="接听"][visibleToUser=true]',
          exampleUrls: 'https://e.gkd.li/fbfea6ba-ce43-4641-a919-9c21fa49dc73',
          snapshotUrls: [
            'https://i.gkd.li/i/18225086',
            'https://i.gkd.li/i/23295677',
          ],
        },
      ],
    },
    {
      key: 40,
      name: '功能类-点击语音条菜单里的转文字',
      desc: '点击 长按语音条后弹出的菜单 中的转文字',
      rules: [
        {
          fastQuery: true,
          activityIds: [
            '.ui.LauncherUI',
            '.ui.chatting.ChattingUI',
            '.ui.chatting.variants.ChattingMainUI',
          ],
          matches: '@[clickable=true] >2 [text="转文字"]',
          exampleUrls: 'https://e.gkd.li/c35fafc8-9d96-4178-9aac-f16394d2c666',
          snapshotUrls: [
            'https://i.gkd.li/i/19774491',
            'https://i.gkd.li/i/19792042',
            'https://i.gkd.li/i/25002786',
          ],
        },
      ],
    },
    {
      key: 41,
      name: '功能类-自动接龙',
      desc: '手动点接龙后点击加号再点击发送',
      fastQuery: true,
      activityIds: '.plugin.groupsolitaire.ui.GroupSolitatireEditUI',
      rules: [
        {
          key: 0,
          matches:
            '@[desc="添加"] -n LinearLayout > [text^="由"][text*="发起接龙"][visibleToUser=true]',
          exampleUrls: 'https://e.gkd.li/5f446d2a-432f-4dca-9bb7-81eba83713c6',
          snapshotUrls: 'https://i.gkd.li/i/21705413',
        },
        {
          preKeys: [0],
          matches:
            '@[text="发送"] < LinearLayout < LinearLayout < LinearLayout - [vid="actionbar_up_indicator"][visibleToUser=true]',
          exampleUrls: 'https://e.gkd.li/30f0f903-0a1a-422e-991c-02b7cbedc2da',
          snapshotUrls: 'https://i.gkd.li/i/21705384',
        },
      ],
    },
    {
      key: 42,
      name: '功能类-自动点击未读消息（头像右上角为数字）',
      rules: [
        {
          fastQuery: true,
          activityIds: '.ui.LauncherUI',
          matches:
            'TextView[childCount=0] - ImageView[childCount=0] < RelativeLayout[childCount=2] < LinearLayout < @LinearLayout[clickable=true][visibleToUser=true] <n ListView <n RelativeLayout < FrameLayout < FrameLayout < FrameLayout < ViewGroup < FrameLayout < FrameLayout < [id="android:id/content"]',
          snapshotUrls: 'https://i.gkd.li/i/23737039',
        },
      ],
    },
    {
      key: 43,
      name: '功能类-自动点击未读消息（头像右上角为红点）',
      rules: [
        {
          fastQuery: true,
          activityIds: '.ui.LauncherUI',
          matches:
            'ImageView[childCount=0] - ImageView[childCount=0] < RelativeLayout[childCount=2] < LinearLayout < @LinearLayout[clickable=true][visibleToUser=true] <n ListView <n RelativeLayout < FrameLayout < FrameLayout < FrameLayout < ViewGroup < FrameLayout < FrameLayout < [id="android:id/content"]',
          snapshotUrls: 'https://i.gkd.li/i/23737039',
        },
      ],
    },
    {
      key: 44,
      name: '功能类-自动允许打开外部应用',
      desc: '点击允许',
      rules: [
        {
          fastQuery: true,
          activityIds: [
            '.plugin.webview.ui.tools.MMWebViewUI',
            '.ui.chatting.AppAttachNewDownloadUI',
          ],
          matches: [
            '[text^="即将离开微信"][visibleToUser=true]',
            '[text="允许"][visibleToUser=true]',
          ],
          snapshotUrls: [
            'https://i.gkd.li/i/24161524',
            'https://i.gkd.li/i/26024460',
          ],
          exampleUrls: 'https://e.gkd.li/e48afed5-a42b-4167-b2f3-e0e89eb57645',
        },
      ],
    },
    {
      key: 45,
      name: '功能类-文件自动预览',
      desc: '未下载文件-点击预览',
      fastQuery: true,
      actionMaximum: 1,
      rules: [
        {
          activityIds: '.ui.container.MMCommonActivity',
          matches:
            '[text^="14天内可以预览"] - [text="下载"] - [text="预览"][clickable=true][visibleToUser=true]',
          snapshotUrls: [
            'https://i.gkd.li/i/25832752', // 点击预览
            'https://i.gkd.li/i/25832868', // 点击后的预览窗口
          ],
          exampleUrls: [
            'https://e.gkd.li/51a4f07b-ca93-46f4-b301-9ed197862d96',
            'https://e.gkd.li/c4e42c3b-a071-427b-9a4c-a1035421836c',
          ],
        },
      ],
    },
    {
      key: 46,
      name: '功能类-文件自动app打开',
      desc: '办公文档点下面第一个(默认)app打开',
      fastQuery: true,
      actionCd: 2000, // 防止点击跳转太快，控制速率
      rules: [
        {
          activityIds: '.ui.chatting.AppAttachNewDownloadUI',
          matches:
            '@LinearLayout[clickable=true][index=0][childCount=2] < RecyclerView - [text="用QQ浏览器打开"][visibleToUser=true]',
          snapshotUrls: 'https://i.gkd.li/i/26024073',
          exampleUrls: 'https://e.gkd.li/13608598-f371-467a-8162-354110b8c79f',
        },
      ],
    },
    {
      key: 47,
      name: '功能类-自动清缓存',
      desc: '存储空间页-清理x2-完成⚠️小程序重要数据慎用',
      actionMaximum: 1,
      resetMatch: 'app',
      fastQuery: true,
      activityIds: [
        '.ui.vas.VASCommonActivity',
        '.plugin.clean.ui.fileindexui.', //通配
      ],
      rules: [
        {
          key: 0,
          name: '清理',
          matches:
            '@Button[text^="清" || text="Clear"][clickable=true][visibleToUser=true] -n [text="缓存" || text="快取" || text="Cache"]',
          snapshotUrls: [
            'https://i.gkd.li/i/26159733',
            'https://i.gkd.li/i/26162844',
          ],
          exampleUrls: 'https://e.gkd.li/0e5e1dfa-f0c2-4823-bb3c-33d23ac2d122',
        },
        {
          key: 1,
          preKeys: [0],
          name: '确认清理',
          matches:
            '@Button[clickable=true] < FrameLayout -2 [text*="估" || text="Estimated"][visibleToUser=true]',
          snapshotUrls: 'https://i.gkd.li/i/26159823',
          exampleUrls: 'https://e.gkd.li/ac107188-5b53-4d25-9e81-0f5266470300',
        },
        {
          key: 2,
          preKeys: [1],
          name: '再次确认',
          matches:
            'LinearLayout > @Button[clickable=true][visibleToUser=true] - [text="取消" || text="Cancel"]',
          snapshotUrls: 'https://i.gkd.li/i/26223829',
          exampleUrls: 'https://e.gkd.li/7f1a36d0-46a2-49fc-93f2-7f5672cb8dc1',
        },
        {
          preKeys: [1],
          name: '完成',
          matches:
            'LinearLayout[childCount=5] > [text="我知道了" || text="Got It"][clickable=true]',
          snapshotUrls: [
            'https://i.gkd.li/i/26159824',
            'https://i.gkd.li/i/26162845',
          ],
          exampleUrls: 'https://e.gkd.li/a83a2fb8-19ac-4a2f-aa08-03d5921d9328',
        },
      ],
    },
    {
      key: 48,
      name: '功能类-快速切换账号',
      desc: '适合俩账号的使用再多无法确认是否可行',
      actionMaximum: 2,
      resetMatch: 'app',
      rules: [
        {
          fastQuery: true,
          activityIds: '.plugin.setting.ui.setting.SettingsSwitchAccountUI',
          matches:
            'RelativeLayout[childCount=2] < @FrameLayout[clickable=true] <n LinearLayout - RelativeLayout > [text$="以切换账号"][visibleToUser=true]',
          snapshotUrls: [
            'https://i.gkd.li/i/26159956', // 第一个登录
            'https://i.gkd.li/i/29710717', // 第二个登录
          ],
          exampleUrls: 'https://e.gkd.li/0ee723f0-e6e5-4018-9cfa-7a8de22b91e1',
        },
      ],
    },
    {
      key: 49,
      name: '功能类-直接定位到聊天位置',
      desc: '点引用消息-定位到聊天位置(左下角)',
      rules: [
        {
          fastQuery: true,
          activityIds: '.ui.chatting.TextPreviewUI',
          matches:
            '@LinearLayout[clickable=true] - * ->2 TextView[visibleToUser=true] < * < ScrollView < * < * < * < [id="android:id/content"]',
          snapshotUrls: 'https://i.gkd.li/i/26310231',
          exampleUrls: 'https://e.gkd.li/9b2b5ed6-bf1d-4b13-aba5-b51e978df562',
        },
      ],
    },
    {
      key: 50,
      name: '功能类-语音通话时自动开[扬声器]',
      desc: '⚠️ 1分钟内接听有效',
      rules: [
        {
          fastQuery: true,
          actionCd: 3000, // 太短会反复点击
          forcedTime: 60000, // 若是从对方拨打过来,我方点击接听后的节点变化gkd感知不到
          activityIds: '.plugin.voip.ui.VideoActivity',
          matches:
            '@Button[desc="扬声器已关"] <n View[childCount>8] < View < View < View < FrameLayout < FrameLayout < [id="android:id/content"]',
          snapshotUrls: 'https://i.gkd.li/i/27175638',
          excludeSnapshotUrls: 'https://i.gkd.li/i/27175665', // 扬声器已开
        },
      ],
    },
    {
      key: 51,
      name: '功能类-Web风险警告[继续访问]',
      desc: '自动点击继续访问',
      matchTime: 10000,
      rules: [
        {
          activityIds: '.plugin.webview.ui.tools.MMWebViewUI',
          matches:
            '[text="将要访问"] +2 [text^="该网页可能存在"] + Button[text="继续访问"][visibleToUser=true]',
          snapshotUrls: 'https://i.gkd.li/i/28023822',
          exampleUrls: 'https://e.gkd.li/d1aaa9d9-e7a1-4007-bb48-2b5f0faa346b',
        },
      ],
    },
    {
      key: 52,
      name: '通知提示-其他应用打开使用功能须知',
      desc: '直接确认不墨迹',
      rules: [
        {
          fastQuery: true,
          activityIds: '.ui.chatting.AppAttachNewDownloadUI',
          matches:
            '@[text="确认" || text="確定" || text="OK"] <2 [childCount=2] - ScrollView >2 [visibleToUser=true][text*="《其他应用打开"] - [text="功能使用须知"]',
          snapshotUrls: 'https://i.gkd.li/i/28420481',
          exampleUrls: 'https://e.gkd.li/ad334a60-8a62-41f2-b123-e4a137daa89e',
        },
      ],
    },
    {
      key: 53,
      name: '通知提示-暂不开启指纹支付',
      desc: '支付后出现全屏弹窗=> 点击[暂不开启]',
      rules: [
        {
          fastQuery: true,
          activityIds: '.plugin.lite.ui.WxaLiteAppTransparentLiteUI',
          matches:
            '@Button[desc="暂不开启"][visibleToUser=true] - * -> [desc="开启指纹支付"] <<2 * <n [childCount>3] <<6 [id="android:id/content"]',
          snapshotUrls: 'https://i.gkd.li/i/28420693',
          exampleUrls: 'https://e.gkd.li/95edbe33-86d4-4075-99e1-cec1a6609595',
        },
      ],
    },
    {
      key: 54,
      name: '功能类-撤回消息自动重新编辑',
      desc: '只点击一次(切换界面重置次数),日常情况够用',
      actionMaximum: 1,
      rules: [
        {
          fastQuery: true,
          activityIds: '.ui.LauncherUI',
          matches:
            '@TextView[clickable=true][text$="重新编辑"][visibleToUser=true] <<2 LinearLayout <n RecyclerView <2 * <<2 * <4 * < * <2 * - FrameLayout >4 [vid="actionbar_up_indicator"]',
          snapshotUrls: 'https://i.gkd.li/i/28559913',
          exampleUrls: 'https://e.gkd.li/d1813063-6580-4adc-be28-93226969e63b',
        },
      ],
    },
    {
      key: 55,
      name: '其他-支付前[取消]开通免密支付',
      desc: '支付前,[关掉]默认开通免密支付的开关',
      actionMaximum: 1, // 只点击一次,想要可以再打开
      rules: [
        {
          fastQuery: true,
          activityIds:
            'com.tencent.mm.plugin.lite.ui.WxaLiteAppTransparentLiteUI',
          matches:
            '@Button[desc^="开通"][desc*="免密支付"][desc$="打开"] <2 View[childCount=8] <<7 FrameLayout <<3 [id="android:id/content"]',
          position: {
            right: 'width * 0.1', //由节点右边往节点中心方向偏移 10% 的 width
            top: 'height/2',
          },
          snapshotUrls: 'https://i.gkd.li/i/29682457',
          excludeSnapshotUrls: 'https://i.gkd.li/i/29682465',
          exampleUrls: 'https://e.gkd.li/59fb8537-9721-459a-992d-1d1e58d9c29f',
        },
      ],
    },
    {
      key: 56,
      name: '功能类-付款时点击[使用面容]',
      desc: '由[输密码]切换到[刷脸]',
      rules: [
        {
          fastQuery: true,
          activityIds: '.plugin.lite.ui.WxaLiteAppTransparentLiteUI',
          matches: [
            '[vid="tenpay_keyboard_1"][visibleToUser=true]',
            '[desc="使用面容"]',
          ],
          snapshotUrls: 'https://i.gkd.li/i/30642415',
          exampleUrls: 'https://e.gkd.li/0cb6496a-860e-41a5-b58a-16e07cc0214a',
        },
      ],
    },
    {
      key: 57,
      name: '功能类-登录-平板同时登',
      desc: '自动点击[平板和手机同时登录]',
      fastQuery: true,
      actionMaximum: 1,
      resetMatch: 'app',
      matchTime: 10000,
      activityIds: '.plugin.account.ui.LoginPasswordUI',
      rules: [
        {
          matches:
            '@Button[text="平板和手机同时登录"] - LinearLayout >3 [text="登录"]',
          snapshotUrls: 'https://i.gkd.li/i/32757828',
          exampleUrls: 'https://e.gkd.li/c3ca6901-9b7d-47d3-b879-69b615f8d09b',
        },
      ],
    },
  ],
});
