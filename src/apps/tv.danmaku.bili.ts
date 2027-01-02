import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'tv.danmaku.bili',
  name: '哔哩哔哩',
  groups: [
    {
      key: -1,
      name: '开屏广告',
      matchRoot: true,
      fastQuery: true,
      //matchTime: 10000, 从桌面小组件进入哔哩哔哩观看视频后，退出返回到哔哩哔哩首页时会跳出开屏广告
      actionMaximum: 2, // 可能连续出现两次 https://github.com/AIsouler/GKD_subscription/issues/1280
      resetMatch: 'app',
      priorityTime: 10000,
      rules: [
        {
          actionCd: 500,
          matches: '[vid="count_down" || vid="skip"][visibleToUser=true]', // [text*="跳过"] 可能会误触搜索框
          snapshotUrls: [
            'https://i.gkd.li/i/16187624',
            'https://i.gkd.li/i/16484445',
          ],
        },
      ],
    },
    {
      key: 0,
      name: '局部广告-评论区顶部公告横幅',
      rules: [
        {
          fastQuery: true,
          excludeActivityIds: [
            'com.bilibili.bililive.room.ui.roomv3.LiveRoomActivityV3',
            '.MainActivityV2',
          ],
          matches:
            'LinearLayout[vid="ad_tint_frame"] > ImageView[vid="close"][desc="关闭"]',
          snapshotUrls: [
            'https://i.gkd.li/i/12785461',
            'https://i.gkd.li/i/12775156',
          ],
        },
      ],
    },
    {
      key: 2,
      name: '分段广告-动态推荐卡片广告',
      desc: '点击卡片右上角[广告]按钮-点击不感兴趣',
      fastQuery: true,
      activityIds: '.MainActivityV2',
      rules: [
        {
          key: 1,
          matches: '[vid="ad_goods_mark_big"]',
          snapshotUrls: 'https://i.gkd.li/i/12700222',
        },
        {
          preKeys: [1],
          matches: '[text="不感兴趣"][id^="tv.danmaku.bili:id/reason"]',
          snapshotUrls: 'https://i.gkd.li/i/12700243',
        },
      ],
    },
    {
      key: 3,
      name: '功能类-自动[展开]视频简介',
      desc: '点击横版视频标题右侧',
      rules: [
        {
          fastQuery: true,
          activityIds:
            'com.bilibili.ship.theseus.detail.UnitedBizDetailsActivity',
          excludeMatches: '[vid="subscribe"][text="收藏"][visibleToUser=true]',
          matches:
            '@[vid="arrow"] <2 [childCount=2] + [visibleToUser=true] > [vid="desc"][visibleToUser=false]',
          snapshotUrls: 'https://i.gkd.li/i/31691020',
          excludeSnapshotUrls: [
            'https://i.gkd.li/i/31691968', // 已展开, [vid="desc"][visibleToUser=true]
            'https://i.gkd.li/i/31817499', // 被 [收藏] 遮挡
          ],
          exampleUrls: 'https://e.gkd.li/977a9ad8-63d6-4b7d-a5f8-78ba5632b91a',
        },
      ],
    },
    {
      key: 4,
      name: '功能类-自动[关闭]弹幕',
      desc: '仅在视频详情页生效',
      rules: [
        {
          fastQuery: true,
          actionCd: 3000, //防节点缓存未刷新导致重复触发
          actionDelay: 300, //防点击太快无效
          activityIds:
            'com.bilibili.ship.theseus.detail.UnitedBizDetailsActivity',
          matches:
            '@[desc="关闭弹幕" || desc="Disable danmu"] <2 View < View < [vid="danmaku_input_parent"]',
          snapshotUrls: [
            'https://i.gkd.li/i/33745857', // 关闭弹幕
            'https://i.gkd.li/i/34027203', // Disable danmu
          ],
          excludeSnapshotUrls: 'https://i.gkd.li/i/33745620', //弹幕已关闭
          exampleUrls: 'https://e.gkd.li/abf8fe28-1d92-4603-9463-291f8ef66b92',
        },
      ],
    },
    {
      key: 6,
      name: '更新提示',
      fastQuery: true,
      actionMaximum: 1,
      resetMatch: 'app',
      activityIds: [
        'com.bilibili.app.preferences.BiliPreferencesActivity',
        '.ui.splash.ad.page.HotSplashActivity',
        '.MainActivityV2',
      ],
      rules: [
        {
          key: 1,
          matches: '[text="忽略此版本的更新"][checked=false]',
          snapshotUrls: [
            'https://i.gkd.li/i/12649689',
            'https://i.gkd.li/i/13212209',
            'https://i.gkd.li/i/13228977',
          ],
        },
        {
          preKeys: [1],
          matches: '[vid="update_btn_cancel"]',
          snapshotUrls: [
            'https://i.gkd.li/i/12649689',
            'https://i.gkd.li/i/13212209',
            'https://i.gkd.li/i/13228977',
          ],
        },
      ],
    },
    {
      key: 7,
      name: '局部广告-视频页广告',
      desc: '领取大会员月卡,B站免流星卡',
      fastQuery: true,
      activityIds: 'com.bilibili.ship.theseus.detail.UnitedBizDetailsActivity',
      rules: [
        {
          key: 1,
          matchTime: 10000,
          actionMaximum: 1,
          activityIds: [
            'com.bilibili.ship.theseus.detail.UnitedBizDetailsActivity',
            'com.bilibili.video.videodetail.VideoDetailsActivity',
          ],
          matches: '[vid="toast_x"]',
          snapshotUrls: [
            'https://i.gkd.li/i/12892611',
            'https://i.gkd.li/i/13308344',
            'https://i.gkd.li/i/13538048',
          ],
        },
        {
          key: 2,
          matches:
            '@[vid="close"][visibleToUser=true] - [text$="免费领B站大会员"]',
          exampleUrls: 'https://e.gkd.li/cd934dfc-666e-4562-8b77-aac95f73694e',
          snapshotUrls: 'https://i.gkd.li/i/18165189',
        },
        {
          key: 3,
          matches:
            '[desc="close"] < @[clickable=true] <3 View <2 [childCount=4] < View <2 View < ComposeView < FrameLayout < [vid="fl_tab_pager_container"]',
          snapshotUrls: 'https://i.gkd.li/i/31067294',
          exampleUrls: 'https://e.gkd.li/696de68a-489f-4d42-b652-afbdf7351145',
        },
      ],
    },
    {
      key: 8,
      name: '局部广告-直播间悬浮窗广告',
      desc: '点击关闭',
      fastQuery: true,
      activityIds: 'com.bilibili.bililive.room.ui.roomv3.LiveRoomActivityV3',
      rules: [
        {
          key: 0,
          matches:
            '[vid="shopping_close" || vid="live_game_card_close" || vid="match_close" || vid="iv_pop_rank_guide_card_close" || vid="card_close"][clickable=true]',
          snapshotUrls: [
            'https://i.gkd.li/i/13200549', // (旧快照无vid,但能用) shopping_close
            'https://i.gkd.li/i/22990081', // live_game_card_close
            'https://i.gkd.li/i/23098023', // match_close
            'https://i.gkd.li/i/25238734', // iv_pop_rank_guide_card_close
            'https://i.gkd.li/i/25569011', // card_close
          ],
        },
        {
          key: 1,
          forcedTime: 120000, // 主动查询2分钟
          matches:
            '@[vid="close" || vid="iv_close"] - [vid="up_avatar" || vid="gift_icon" || vid="follow_container"][visibleToUser=true]',
          snapshotUrls: [
            'https://i.gkd.li/i/32246446',
            'https://i.gkd.li/i/18046573',
            'https://i.gkd.li/i/22990105',
          ],
        },
        {
          key: 2,
          matchTime: 10000,
          actionMaximum: 1, //防止循环展开关闭
          matches:
            '@[clickable=true][visibleToUser=true] < [vid="pager"] < FrameLayout[index=parent.childCount.minus(1)] <(2,3,4) [vid="vertical_container"]',
          snapshotUrls: [
            'https://i.gkd.li/i/24985920',
            'https://i.gkd.li/i/25240029',
            'https://i.gkd.li/i/25369451', // 误触快照
            'https://i.gkd.li/i/25569011', // 误触快照2
          ],
        },
      ],
    },
    {
      key: 9,
      name: '权限提示-通知权限',
      fastQuery: true,
      matchTime: 10000,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          activityIds: [
            '.MainActivityV2',
            'com.bilibili.video.story.StoryTransparentActivity',
            'com.bilibili.teenagersmode.ui.TeenagersModeDialogActivity',
          ],
          matches: '[text$="通知"] +2 * > [vid="close"]',
          snapshotUrls: [
            'https://i.gkd.li/i/13229159',
            'https://i.gkd.li/i/13614090',
            'https://i.gkd.li/i/21578494',
          ],
        },
      ],
    },
    {
      key: 10,
      name: '分段广告-首页推荐视频卡片广告',
      desc: '关闭商业广告',
      fastQuery: true,
      activityIds: '.MainActivityV2',
      rules: [
        {
          key: 0,
          matches:
            '[desc^="广告," || desc^=",视频," || desc=null][id$="ad_tint_frame" || id$="root_container" || id$="constraintLayout"][visibleToUser=true] >(1,2,3) [vid="more" || id="tv.danmaku.bili.adbiz:id/more"]',
          snapshotUrls: [
            'https://i.gkd.li/i/14083540', // 广告 [vid="ad_tint_frame"] >2 [vid="more"]
            'https://i.gkd.li/i/14588315', // 广告 [vid="ad_tint_frame"] >2 [vid="more"]
            'https://i.gkd.li/i/18274379', // 广告 [vid="root_container"] >3 [vid="more"]
            'https://i.gkd.li/i/19537979', // 去淘宝 [vid="root_container"] >3 [vid="more"]
            'https://i.gkd.li/i/23012670', // 去淘宝 [id$="ad_tint_frame"]
            'https://i.gkd.li/i/27686976', // 上淘宝 [vid="root_container"] > [vid="more"]
          ],
        },

        //预留key
        {
          preKeys: [0],
          key: 50,
          name: '②点击[不感兴趣/内容过多]等',
          matches:
            '@[clickable=true] > [text="此类内容过多" || text="相似内容过多" || text="不感兴趣" || text="up主不感兴趣" || text="对该up的直播不感兴趣" || text="我不想看" || text="引人不适" || text="不喜欢此商品"]',
          snapshotUrls: [
            'https://i.gkd.li/i/13625309', //up主不感兴趣
            'https://i.gkd.li/i/13742257', //不感兴趣
            'https://i.gkd.li/i/14155801', //不感兴趣、相似内容过多
            'https://i.gkd.li/i/18274380', //相似内容过多、up主不感兴趣
            'https://i.gkd.li/i/18292926', //对该up的直播不感兴趣
            'https://i.gkd.li/i/20710223', //我不想看
            'https://i.gkd.li/i/23687208', //引人不适
            'https://i.gkd.li/i/24836772', //此类内容过多
            'https://i.gkd.li/i/34849877', //不喜欢此商品
          ],
          excludeSnapshotUrls: [
            'https://i.gkd.li/i/18292929',
            'https://i.gkd.li/i/18306849',
          ],
        },
        {
          preKeys: [50],
          key: 70,
          name: '③点击[xx内容过多]',
          matches:
            '@FrameLayout[clickable=true] > [text="此类内容过多" || text="相似内容过多"][visibleToUser=true]',
          exampleUrls: 'https://e.gkd.li/2aba6082-1047-464e-959c-82ee62e492aa',
          snapshotUrls: [
            'https://i.gkd.li/i/20718890',
            'https://i.gkd.li/i/20720187',
          ],
        },
      ],
    },
    {
      key: 1001, // 拆分于key10, 功能相似, 故让其俩挨在一起
      name: '分段广告-首页推荐推广卡片',
      desc: '创作推广/直播/会员购 等',
      fastQuery: true,
      activityIds: '.MainActivityV2',
      rules: [
        {
          key: 0,
          matches:
            '[desc!^="广告," && desc!^=",视频,"][id$="ad_tint_frame" || id$="root_container" || id$="constraintLayout"][visibleToUser=true] >(1,2,3) [vid="more" || id="tv.danmaku.bili.adbiz:id/more"]',
          snapshotUrls: [
            'https://i.gkd.li/i/18306851', // 创作推广 [vid="ad_tint_frame"] >2 [vid="more"]
            'https://i.gkd.li/i/23123800', // 直播ad [id$="root_container"]
            'https://i.gkd.li/i/23687196', // 直播ad [id$="constraintLayout"]
            'https://i.gkd.li/i/27153803', // 会员购 [vid="ad_tint_frame"] >2 [vid="more"]
          ],
        },
        {
          key: 1,
          matches:
            '[vid="card_content"][getChild(1).getChild(1).vid="corner_hint_container"][visibleToUser=true] >n [vid="inline_more"]',
          exampleUrls: 'https://e.gkd.li/d3d37b4e-cda3-4ba6-8af3-7b45ac8efc10',
          snapshotUrls: 'https://i.gkd.li/i/17428126',
          excludeSnapshotUrls: 'https://i.gkd.li/i/17848536',
        },

        //预留key
        {
          preKeys: [0, 1],
          key: 50,
          name: '②点击[不感兴趣/内容过多]等',
          matches:
            '@[clickable=true] > [text="此类内容过多" || text="相似内容过多" || text="不感兴趣" || text="up主不感兴趣" || text="对该up的直播不感兴趣" || text="我不想看" || text="引人不适" || text="不喜欢此商品"]',
          snapshotUrls: [
            'https://i.gkd.li/i/13625309', //up主不感兴趣
            'https://i.gkd.li/i/13742257', //不感兴趣
            'https://i.gkd.li/i/14155801', //不感兴趣、相似内容过多
            'https://i.gkd.li/i/18274380', //相似内容过多、up主不感兴趣
            'https://i.gkd.li/i/18292926', //对该up的直播不感兴趣
            'https://i.gkd.li/i/20710223', //我不想看
            'https://i.gkd.li/i/23687208', //引人不适
            'https://i.gkd.li/i/24836772', //此类内容过多
            'https://i.gkd.li/i/34849877', //不喜欢此商品
          ],
          excludeSnapshotUrls: [
            'https://i.gkd.li/i/18292929',
            'https://i.gkd.li/i/18306849',
          ],
        },
        {
          preKeys: [50],
          key: 70,
          name: '③点击[xx内容过多]',
          matches:
            '@FrameLayout[clickable=true] > [text="此类内容过多" || text="相似内容过多"][visibleToUser=true]',
          exampleUrls: 'https://e.gkd.li/2aba6082-1047-464e-959c-82ee62e492aa',
          snapshotUrls: [
            'https://i.gkd.li/i/20718890',
            'https://i.gkd.li/i/20720187',
          ],
        },
      ],
    },
    {
      key: 11,
      name: '局部广告-个性化内容推荐弹窗',
      fastQuery: true,
      matchTime: 10000,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          activityIds: '.MainActivityV2',
          matches: '[text="开启个性化内容推荐"] +3 [vid="close_button"]',
          snapshotUrls: 'https://i.gkd.li/i/13448905',
        },
      ],
    },
    {
      key: 12,
      name: '全屏广告-会员弹窗',
      desc: '点击关闭',
      fastQuery: true,
      actionMaximum: 1,
      forcedTime: 10000,
      rules: [
        {
          key: 1,
          //action: 'clickCenter', 此种点击方式在部分应用版本会造成误触，需点击 clickable=true 节点
          activityIds: [
            '.MainActivityV2',
            'com.bilibili.vip.web.VipWebActivity',
            'com.bilibili.module.vip.web.VipWebActivity',
          ],
          matches:
            '@[index=parent.childCount.minus(1)][height<150][visibleToUser=true] <(1,2) View <(1,2) View <(4,5) View < View < View < WebView[text="会员中心" || text="大会员"] < WebView < [vid="webview"]',
          exampleUrls: 'https://e.gkd.li/ac6dd8ae-f18e-4f48-9184-39e4dbd832ba',
          snapshotUrls: [
            'https://i.gkd.li/i/15219142',
            'https://i.gkd.li/i/15220560',
            'https://i.gkd.li/i/15289942',
            'https://i.gkd.li/i/15328394',
            'https://i.gkd.li/i/18236032',
            'https://i.gkd.li/i/22310507',
          ],
        },
        {
          key: 3,
          activityIds: [
            '.MainActivityV2',
            'com.bilibili.vip.web.VipWebActivity',
          ],
          matches:
            '@View[clickable=true][right>getPrev(1).right.minus(20)] -(1,2) [index=0][text*="套餐"] <<n [vid="vip_panel"][height>500]',
          snapshotUrls: [
            'https://i.gkd.li/i/15523975',
            'https://i.gkd.li/i/15814146',
            'https://i.gkd.li/i/34776793',
          ],
          excludeSnapshotUrls: 'https://i.gkd.li/i/34777480', //已折叠, [vid="vip_panel"][height=243]
          exampleUrls: 'https://e.gkd.li/41a7f3ae-c01d-4f1e-a90a-5fefa4606393',
        },
        {
          key: 4,
          activityIds: 'com.bilibili.vip.web.VipWebActivity',
          matches:
            '@Button[desc="收起收银台"] -2 [index=0][text*="套餐"] < View < AlertDialog < View <5 View < WebView < WebView < [vid="webview"]',
          snapshotUrls: 'https://i.gkd.li/i/36318508',
        },
        {
          key: 5,
          activityIds: 'com.bilibili.vip.web.VipWebActivity',
          matches:
            '@TextView[width<130 && height<130] - TextView[childCount=0][id="dialog-canvas"] <<n [vid="webview"]',
          snapshotUrls: 'https://i.gkd.li/i/23385023',
        },
      ],
    },
    {
      key: 13,
      name: '全屏广告-分享稿件弹窗',
      desc: '点击关闭',
      matchTime: 10000,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          fastQuery: true,
          activityIds: '.ui.splash.ad.page.HotSplashActivity',
          matches: '[vid="poster_share_cancel"][visibleToUser=true]',
          exampleUrls:
            'https://m.gkd.li/57941037/80e5730d-6634-4a0a-9c58-c57f7ad5e58c',
          snapshotUrls: 'https://i.gkd.li/i/15858057',
        },
      ],
    },
    {
      key: 14,
      name: '分段广告-搜索结果广告',
      desc: '①点击右下角[菜单] ②点击[不感兴趣]',
      fastQuery: true,
      activityIds: 'com.bilibili.search2.main.BiliMainSearchActivity',
      rules: [
        {
          key: 1,
          name: '①点击右下角[菜单]',
          matches: '[vid="ad_tint_frame"] > [vid="more"][clickable=true]',
          exampleUrls: 'https://e.gkd.li/e5dd30e7-e8dd-42bc-8953-23368e65cca4',
          snapshotUrls: [
            'https://i.gkd.li/i/17269053',
            'https://i.gkd.li/i/17964354',
            'https://i.gkd.li/i/28495212',
          ],
        },
        {
          preKeys: [1],
          name: '②点击[不感兴趣]',
          matches:
            '@[clickable=true] > [text$="不感兴趣" || text*="不想看" || text$="质量差"]',
          exampleUrls: 'https://e.gkd.li/5e6e4b69-ba97-473d-9f62-631c296da589',
          snapshotUrls: [
            'https://i.gkd.li/i/17269055',
            'https://i.gkd.li/i/17964356',
            'https://i.gkd.li/i/22657666', // 直播
          ],
        },
      ],
    },
    {
      key: 15,
      name: '分段广告-视频详情页下方广告',
      desc: '关闭下方商业广告, 含暂停时出现的广告',
      fastQuery: true,
      activityIds: 'com.bilibili.ship.theseus.detail.UnitedBizDetailsActivity',
      rules: [
        {
          key: 0,
          name: '广告/推广',
          matches:
            '[id$="ad_tint_frame"][desc=null || (desc!^="," && desc!^="创作推广," && desc!^="会员购,")][visibleToUser=true] >(1,2) [vid="more" || vid="more_layout" || id="tv.danmaku.bili.adbiz:id/more" || id="tv.danmaku.bili.adbiz:id/more_layout"]',
          snapshotUrls: [
            'https://i.gkd.li/i/17675629', // [vid="more"]
            'https://i.gkd.li/i/21552836',
            'https://i.gkd.li/i/21705345',

            'https://i.gkd.li/i/20739380', // [id="tv.danmaku.bili.adbiz:id/more"]  ; key1501 游戏
            'https://i.gkd.li/i/20744764',

            'https://i.gkd.li/i/20794380', // [id="tv.danmaku.bili.adbiz:id/more_layout"]

            'https://i.gkd.li/i/21947622', // [vid="more_layout"]  ; key1501 纪录片
            'https://i.gkd.li/i/28908101', // [vid="more_layout"] 视频暂停播放时出现的广告
          ],
        },

        // 第二段
        {
          key: 50,
          preKeys: [0],
          name: '②点击[不感兴趣]',
          matches:
            '@[clickable=true] > [text*="不感兴趣" || text="相似内容过多" || text*="不想看" || text$="质量差" || text="减少直播推荐" || text="和当前视频无关" || text="不喜欢此商品"]',
          exampleUrls: 'https://e.gkd.li/23937c2d-379c-4fb5-aaee-7295bcf0afca',
          snapshotUrls: [
            'https://i.gkd.li/i/17676025',
            'https://i.gkd.li/i/17676149',
            'https://i.gkd.li/i/17677147',
            'https://i.gkd.li/i/18296940', // 对该up的直播不感兴趣
            'https://i.gkd.li/i/18306839',
            'https://i.gkd.li/i/20739391', // 不感兴趣、推广质量差
            'https://i.gkd.li/i/24015691', // 我不想看
            'https://i.gkd.li/i/24336415',
            'https://i.gkd.li/i/28659010', // 不想看该内容、广告质量差
            'https://i.gkd.li/i/30885647', // 减少直播推荐、和当前视频无关
            'https://i.gkd.li/i/36809333', // 不喜欢此商品
          ],
        },
        {
          key: 51,
          preKeys: [0],
          name: '②点击[不感兴趣]2', //无快查版
          actionCdKey: 50,
          actionMaximumKey: 50,
          matches:
            '@[clickable=true] > [visibleToUser=true][text*="不感兴趣" || text="相似内容过多" || text*="不想看" || text$="质量差" || text="减少直播推荐" || text="和当前视频无关"]',
          snapshotUrls: ['https://i.gkd.li/i/34722513'],
        },

        // 第三段
        {
          key: 70,
          preKeys: [50, 51],
          name: '③点击[关闭]',
          anyMatches: [
            '[vid="close_dislike"][visibleToUser=true]',
            '@[text="关闭"][clickable=true] -n * <<(2,4) [name$="ComposeView" || name$="FrameLayout"] <n [vid="recycler"]',
          ],
          exampleUrls: 'https://e.gkd.li/80514576-3656-4dcc-89f5-5992803c8e77',
          snapshotUrls: [
            'https://i.gkd.li/i/18587456',
            'https://i.gkd.li/i/25739074',
          ],
        },
      ],
    },
    {
      key: 1501, // 拆分于key15, 功能相似, 故让其俩挨在一起
      name: '分段广告-视频详情页下方推荐卡片',
      desc: '关闭[直播/纪录片/课堂/游戏/推广]卡片',
      fastQuery: true,
      activityIds: 'com.bilibili.ship.theseus.detail.UnitedBizDetailsActivity',
      rules: [
        {
          key: 0,
          name: '课堂/纪录片/游戏/直播',
          matches:
            '[text="课堂" || text="纪录片" || text="游戏" || vid="bottom_container" || vid="live_lottie_layout"][index=2] +n [vid="more"][visibleToUser=true]',
          // matches: '[!(vid="duration" || vid="second_to_last_line_area") || text="课堂"] <3 ViewGroup[getChild(0).vid="cover"] > [vid="more"][visibleToUser=true]',
          snapshotUrls: [
            'https://i.gkd.li/i/23934632', // 课堂
            'https://i.gkd.li/i/23933866', // 纪录片
            'https://i.gkd.li/i/24015674', // 游戏
            'https://i.gkd.li/i/23933925', // vid="bottom_container"
            'https://i.gkd.li/i/17675894', // 直播 vid="live_lottie_layout"
            'https://i.gkd.li/i/18306858', // 直播
            'https://i.gkd.li/i/34722511', // 纪录片
          ],
          // excludeSnapshotUrls: 'https://i.gkd.li/i/24365466', // [vid="second_to_last_line_area"]
          exampleUrls: 'https://e.gkd.li/f7a90a07-6c8e-4986-8306-f64db4412e36',
        },
        {
          key: 1,
          name: '推广/会员购',
          matches:
            '[id$="ad_tint_frame"][desc^="," || desc^="创作推广," || desc^="会员购,"][visibleToUser=true] >(1,2) [vid="more" || vid="more_layout" || id="tv.danmaku.bili.adbiz:id/more" || id="tv.danmaku.bili.adbiz:id/more_layout"]',
          snapshotUrls: [
            'https://i.gkd.li/i/17675629',
            'https://i.gkd.li/i/28908101',
          ],
        },

        // 第二段
        {
          key: 50,
          preKeys: [0, 1],
          name: '②点击[不感兴趣]',
          matches:
            '@[clickable=true] > [text*="不感兴趣" || text="相似内容过多" || text*="不想看" || text$="质量差" || text="减少直播推荐" || text="和当前视频无关" || text="不喜欢此商品"]',
          exampleUrls: 'https://e.gkd.li/23937c2d-379c-4fb5-aaee-7295bcf0afca',
          snapshotUrls: [
            'https://i.gkd.li/i/17676025',
            'https://i.gkd.li/i/17676149',
            'https://i.gkd.li/i/17677147',
            'https://i.gkd.li/i/18296940', // 对该up的直播不感兴趣
            'https://i.gkd.li/i/18306839',
            'https://i.gkd.li/i/20739391', // 不感兴趣、推广质量差
            'https://i.gkd.li/i/24015691', // 我不想看
            'https://i.gkd.li/i/24336415',
            'https://i.gkd.li/i/28659010', // 不想看该内容、广告质量差
            'https://i.gkd.li/i/30885647', // 减少直播推荐、和当前视频无关
            'https://i.gkd.li/i/36809333', // 不喜欢此商品
          ],
        },
        {
          key: 51,
          preKeys: [0, 1],
          name: '②点击[不感兴趣]2', //无快查版
          actionCdKey: 50,
          actionMaximumKey: 50,
          matches:
            '@[clickable=true] > [visibleToUser=true][text*="不感兴趣" || text="相似内容过多" || text*="不想看" || text$="质量差" || text="减少直播推荐" || text="和当前视频无关"]',
          snapshotUrls: ['https://i.gkd.li/i/34722513'],
        },

        // 第三段
        {
          key: 70,
          preKeys: [50, 51],
          name: '③点击[关闭]',
          anyMatches: [
            '[vid="close_dislike"][visibleToUser=true]',
            '@[text="关闭"][clickable=true] -n * <<(2,4) [name$="ComposeView" || name$="FrameLayout"] <n [vid="recycler"]',
          ],
          exampleUrls: 'https://e.gkd.li/80514576-3656-4dcc-89f5-5992803c8e77',
          snapshotUrls: [
            'https://i.gkd.li/i/18587456',
            'https://i.gkd.li/i/25739074',
          ],
        },
      ],
    },
    {
      key: 16,
      name: '功能类-自动关闭故事模式',
      desc: '播放视频时退出竖屏模式',
      matchTime: 10000,
      actionMaximum: 1,
      rules: [
        {
          fastQuery: true,
          activityIds: [
            'com.bilibili.video.story.StoryVideoActivity',
            'com.bilibili.video.story.StoryTransparentActivity',
          ],
          matches: '[vid="story_ctrl_router"][visibleToUser=true]',
          exampleUrls: 'https://e.gkd.li/4bfd6131-d4be-46be-affb-73338b01f49c',
          snapshotUrls: [
            'https://i.gkd.li/i/18164075',
            'https://i.gkd.li/i/23325994',
          ],
        },
      ],
    },
    {
      key: 17,
      name: '功能类-自动[展开更多评论]',
      desc: '某一条评论详情内, 点击底部的[展开更多评论]',
      fastQuery: true,
      activityIds: [
        'com.bilibili.video.story.StoryVideoActivity',
        'com.bilibili.video.story.StoryTransparentActivity',
        'com.bilibili.ship.theseus.detail.UnitedBizDetailsActivity',
        'com.bilibili.ship.theseus.playlist.UnitedPlaylistActivity',
      ],
      rules: [
        {
          key: 0,
          matches: '@LinearLayout[clickable=true] > [text="展开更多评论"]',
          snapshotUrls: [
            'https://i.gkd.li/i/22572375',
            'https://i.gkd.li/i/23325508',
            'https://i.gkd.li/i/22573433',
            'https://i.gkd.li/i/23786106',
          ],
          exampleUrls: 'https://e.gkd.li/e7b7167e-7623-4079-9f16-fd253f303074',
        },
        {
          key: 1,
          matches:
            '[text="展开更多评论"] < @View[clickable=true][top<prev.bottom.plus(300)] <<n [vid="fl_tab_pager_container"]',
          snapshotUrls: 'https://i.gkd.li/i/35903934',
        },
      ],
    },
    {
      key: 18,
      name: '功能类-自动领取会员经验',
      rules: [
        {
          fastQuery: true,
          activityIds: 'com.bilibili.vip.web.VipWebActivity',
          matches:
            '@TextView[index=parent.childCount.minus(1)][text="领取"] -n [text="领经验"] < View <(2,3) View <3 View < [id="app"][getChild(childCount.minus(1)).text$="隐私政策"] <<(5,6) [vid="webview"]',
          snapshotUrls: [
            'https://i.gkd.li/i/22886723', // 领取前
            'https://i.gkd.li/i/22886739', // 领取后
          ],
          excludeSnapshotUrls: 'https://i.gkd.li/i/23385023', // [getChild(childCount.minus(1)).text$="隐私政策"] 排除弹窗
        },
      ],
    },
    {
      key: 19,
      name: '功能类-自动点击查看原图',
      rules: [
        {
          fastQuery: true,
          activityIds: [
            'com.bilibili.video.story.StoryVideoActivity', // 视频：竖屏模式1
            'com.bilibili.video.story.StoryTransparentActivity', // 视频：竖屏模式2
            'com.bilibili.ship.theseus.detail.UnitedBizDetailsActivity', // 视频：详情页模式
            'com.bilibili.ship.theseus.playlist.UnitedPlaylistActivity', // 视频：播放列表（稍后再看/收藏夹）
            'com.bilibili.bplus.followinglist.page.browser.ui.LightBrowserActivityV2', // 动态：图片
            'com.bilibili.lib.ui.ComposeActivity', // 动态：评论图片
            'com.bilibili.column.ui.detail.image.ColumnImageViewerActivity', // 专栏图片
          ],
          matches: '[text^="查看原图"][visibleToUser=true]',
          exampleUrls: 'https://e.gkd.li/c0ffc9cb-fac0-4b5c-9645-3674942b5c7d',
          snapshotUrls: [
            'https://i.gkd.li/i/23325552', // 视频：竖屏模式1
            'https://i.gkd.li/i/23304237', // 视频：竖屏模式2
            'https://i.gkd.li/i/23304245', // 视频：详情页模式
            'https://i.gkd.li/i/23786065', // 视频：播放列表（稍后再看/收藏夹）
            'https://i.gkd.li/i/23305280', // 动态：帖内图片
            'https://i.gkd.li/i/23305281', // 动态：评论图片
            'https://i.gkd.li/i/23305275', // 专栏图片
          ],
        },
      ],
    },
    {
      key: 20,
      name: '评价提示',
      rules: [
        {
          fastQuery: true,
          activityIds: [
            'com.bilibili.search2.main.BiliMainSearchActivity',
            '.MainActivityV2',
          ],
          matches: '[vid="rating_dialog_close"][clickable=true]',
          snapshotUrls: [
            'https://i.gkd.li/i/23440560',
            'https://i.gkd.li/i/28225187',
          ],
        },
      ],
    },
    {
      key: 21,
      name: '功能类-直播自动点赞',
      desc: '左下角提示-点击',
      rules: [
        {
          fastQuery: true,
          activityIds:
            'com.bilibili.bililive.room.ui.roomv3.LiveRoomActivityV3',
          matches: '@[vid="live_combo_action_button"] > [text="点赞"]',
          snapshotUrls: 'https://i.gkd.li/i/25238947',
        },
      ],
    },
    {
      key: 22,
      name: '功能类-直播自动投喂粉丝团',
      desc: '左下角提示-点击投喂_需要0.1米谨慎开启(虽然只有一次)',
      matchTime: 10000,
      actionMaximum: 1,
      rules: [
        {
          fastQuery: true,
          activityIds:
            'com.bilibili.bililive.room.ui.roomv3.LiveRoomActivityV3',
          matches: '@[vid="live_combo_action_button"] > [text="投喂"]',
          snapshotUrls: 'https://i.gkd.li/i/25238945',
        },
      ],
    },
    {
      key: 23,
      name: '功能类-视频自动x1.25倍速(⚠️三选一)',
      desc: '依次点击 ①视频 ②更多 ③1.25倍速',
      fastQuery: true,
      actionMaximum: 1,
      resetMatch: 'match', // activityId 变化后重置
      actionCd: 3000,
      rules: [
        {
          key: 1,
          name: '①点击视频',
          actionDelay: 1000,
          activityIds:
            'com.bilibili.ship.theseus.detail.UnitedBizDetailsActivity',
          matches:
            '[vid="video_container"] >2 [vid="control_container"][visibleToUser=true][childCount=0]',
          snapshotUrls: [
            'https://i.gkd.li/i/25314184',
            'https://i.gkd.li/i/30978841',
          ],
          excludeSnapshotUrls: 'https://i.gkd.li/i/30980761', // [childCount=1]
        },
        {
          key: 20,
          preKeys: [1],
          name: '②点击[更多]',
          activityIds:
            'com.bilibili.ship.theseus.detail.UnitedBizDetailsActivity',
          matches: '[vid="toolbar_action_overflow"][desc^="更多"]',
          snapshotUrls: 'https://i.gkd.li/i/25314223',
        },
        {
          key: 21,
          name: '②直接点击[更多]',
          activityIds: 'com.bilibili.video.story.StoryVideoActivity',
          matches: '[vid="container_top_more"][visibleToUser=true]',
          snapshotUrls: 'https://i.gkd.li/i/30979293', //竖版视频
        },
        {
          key: 30,
          preKeys: [20, 21],
          name: '③选择[1.25]倍速',
          activityIds: [
            'com.bilibili.ship.theseus.detail.UnitedBizDetailsActivity',
            'com.bilibili.video.story.StoryVideoActivity',
          ],
          matches:
            '[text="倍速"] + * >2 @[clickable=true] > [vid="title"][text="1.25"][visibleToUser=true]',
          snapshotUrls: [
            'https://i.gkd.li/i/25314490',
            'https://i.gkd.li/i/30979294', //竖版视频
          ],
        },
      ],
    },
    {
      key: 24, // 快照参考key23
      name: '功能类-视频自动x1.5倍速(⚠️三选一)',
      desc: '依次点击 ①视频 ②更多 ③1.5倍速',
      fastQuery: true,
      actionMaximum: 1,
      resetMatch: 'match',
      actionCd: 3000,
      rules: [
        {
          key: 1,
          name: '①点击视频',
          actionDelay: 1000,
          activityIds:
            'com.bilibili.ship.theseus.detail.UnitedBizDetailsActivity',
          matches:
            '[vid="video_container"] >2 [vid="control_container"][visibleToUser=true][childCount=0]',
        },
        {
          key: 20,
          preKeys: [1],
          name: '②点击[更多]',
          activityIds:
            'com.bilibili.ship.theseus.detail.UnitedBizDetailsActivity',
          matches: '[vid="toolbar_action_overflow"][desc^="更多"]',
        },
        {
          key: 21,
          name: '②直接点击[更多]',
          activityIds: 'com.bilibili.video.story.StoryVideoActivity',
          matches: '[vid="container_top_more"][visibleToUser=true]',
        },
        {
          key: 30,
          preKeys: [20, 21],
          name: '③选择[1.5]倍速',
          activityIds: [
            'com.bilibili.ship.theseus.detail.UnitedBizDetailsActivity',
            'com.bilibili.video.story.StoryVideoActivity',
          ],
          matches:
            '[text="倍速"] + * >2 @[clickable=true] > [vid="title"][text="1.5"][visibleToUser=true]',
          snapshotUrls: [
            'https://i.gkd.li/i/25314490',
            'https://i.gkd.li/i/30979294', //竖版视频
          ],
        },
      ],
    },
    {
      key: 25, // 快照参考key23
      name: '功能类-视频自动x2.0倍速(⚠️三选一)',
      desc: '依次点击 ①视频 ②更多 ③1.25倍速',
      fastQuery: true,
      actionMaximum: 1,
      resetMatch: 'match',
      actionCd: 3000,
      rules: [
        {
          key: 1,
          name: '①点击视频',
          actionDelay: 1000,
          activityIds:
            'com.bilibili.ship.theseus.detail.UnitedBizDetailsActivity',
          matches:
            '[vid="video_container"] >2 [vid="control_container"][visibleToUser=true][childCount=0]',
        },
        {
          key: 20,
          preKeys: [1],
          name: '②点击[更多]',
          activityIds:
            'com.bilibili.ship.theseus.detail.UnitedBizDetailsActivity',
          matches: '[vid="toolbar_action_overflow"][desc^="更多"]',
        },
        {
          key: 21,
          name: '②直接点击[更多]',
          activityIds: 'com.bilibili.video.story.StoryVideoActivity',
          matches: '[vid="container_top_more"][visibleToUser=true]',
        },
        {
          key: 30,
          preKeys: [20, 21],
          name: '③选择[2.0]倍速',
          activityIds: [
            'com.bilibili.ship.theseus.detail.UnitedBizDetailsActivity',
            'com.bilibili.video.story.StoryVideoActivity',
          ],
          matches:
            '[text="倍速"] + * >2 @[clickable=true] > [vid="title"][text="2.0"][visibleToUser=true]',
          snapshotUrls: [
            'https://i.gkd.li/i/25314490',
            'https://i.gkd.li/i/30979294', //竖版视频
          ],
        },
      ],
    },
    {
      key: 26,
      name: '功能类-自动[展开]长评论',
      desc: '字数太多的评论自动点击展开',
      fastQuery: true,
      activityIds: 'com.bilibili.ship.theseus.detail.UnitedBizDetailsActivity',
      rules: [
        {
          key: 0,
          name: '①点击[展开]',
          actionCd: 2000, //防止节点缓存未销毁导致二次触发
          matches:
            '@Button[index=parent.childCount.minus(1)][clickable=true][desc*="展开"] <n View[desc!=null] <n View[childCount>5] <n * <<3 ComposeView < [vid="comment_container"]',
          snapshotUrls: 'https://i.gkd.li/i/35903016',
          exampleUrls: 'https://e.gkd.li/f3415817-7785-4f2f-a8c6-d3acf72cad47',
        },
        {
          key: 1,
          name: '②坐标点击[展开]',
          actionCdKey: 0, //共享&优先key0冷却状态
          position: {
            left: 'width * 0.1',
            bottom: 'height * 0.1',
          },
          matches:
            '[vid="comment_message"][text$="展开"][clickable=true][visibleToUser=true]',
          snapshotUrls: 'https://i.gkd.li/i/25314489',
        },
      ],
    },
    {
      key: 27,
      name: '局部广告-首页浮标广告',
      rules: [
        {
          fastQuery: true,
          activityIds: '.MainActivityV2',
          matches: '[vid="animation_close"][clickable=true]',
          snapshotUrls: 'https://i.gkd.li/i/25357810',
        },
      ],
    },
    {
      key: 28,
      name: '权限提示-悬浮窗权限',
      desc: '点击[暂不开启]小窗模式',
      rules: [
        {
          fastQuery: true,
          activityIds: [
            'com.bilibili.ship.theseus.detail.UnitedBizDetailsActivity',
            'com.bilibili.video.story.StoryVideoActivity',
          ],
          matches: [
            '[text^="开启悬浮窗"]',
            '[text="暂不开启"][clickable=true]',
          ],
          snapshotUrls: [
            'https://i.gkd.li/i/25470098',
            'https://i.gkd.li/i/27551046',
          ],
        },
      ],
    },
    {
      key: 29,
      name: '局部广告-顶部黄色横幅提示',
      desc: '点击横幅右边x掉',
      rules: [
        {
          fastQuery: true,
          activityIds: '.ui.webview.MWebActivity',
          matches:
            '@Image[text^="yellow-tip-close"] <3 [childCount=3] <2 [id="app"] < WebView < WebView < [vid="webview"]',
          snapshotUrls: 'https://i.gkd.li/i/25563755',
        },
      ],
    },
    {
      key: 30,
      name: '功能类-创作中心自动展开更多',
      desc: '点击[展开更多]',
      fastQuery: true,
      rules: [
        {
          key: 0,
          activityIds:
            'com.bilibili.upper.module.uppercenter.activity.UpperCenterMainActivity', //通配
          matches:
            '[vid="tv_expand"][text*="展开"][clickable=true][visibleToUser=true]',
          snapshotUrls: 'https://i.gkd.li/i/25563935',
          excludeSnapshotUrls: 'https://i.gkd.li/i/25563937', // 已展开状态
        },
        {
          key: 1,
          activityIds: '.ui.webview.MWebActivity',
          matches:
            'Image - @TextView[text="展开更多"] < View[childCount=2][visibleToUser=true] <n [id="app"] < WebView < WebView < [vid="webview"]',
          snapshotUrls: 'https://i.gkd.li/i/25564200',
          // excludeSnapshotUrls: 'https://i.gkd.li/i/25564199', // 已展开状态
        },
      ],
    },
    {
      key: 31,
      name: '局部广告-会员购',
      desc: '底部横幅Ad',
      rules: [
        {
          fastQuery: true,
          activityIds: '.MainActivityV2',
          matches: '[vid="mall_home_newuser_coupon_close"][clickable=true]',
          snapshotUrls: 'https://i.gkd.li/i/26240948',
          exampleUrls: 'https://e.gkd.li/027bbea9-3479-4c8c-a0b2-88fee8f03a85',
        },
      ],
    },
    {
      key: 32,
      name: '局部广告-视频页-即将展示Ad',
      desc: '视频途中[x秒后展示广告] -> 取消',
      rules: [
        {
          fastQuery: true,
          matchRoot: true,
          // forcedTime: 3600000, // 主动查询1小时
          activityIds:
            'com.bilibili.ship.theseus.detail.UnitedBizDetailsActivity',
          matches:
            '@[text="取消"] - [visibleToUser=true][text="后将展示广告"] <<n [vid="video_container"]',
          snapshotUrls: [
            'https://i.gkd.li/i/29379312',
            'https://i.gkd.li/i/32741484',
            'https://i.gkd.li/i/32783449',
          ],
          exampleUrls: 'https://e.gkd.li/2fed6260-9cd4-4546-a8ea-de89fce88b5d',
        },
      ],
    },
    {
      key: 33,
      name: '其他-完善信息弹窗',
      desc: '按[返回键]',
      rules: [
        {
          fastQuery: true,
          action: 'back',
          activityIds: '.MainActivityV2',
          matches:
            '[vid="design_bottom_sheet"] >2 [vid="title"][text="完善信息，获取精准推荐"]',
          snapshotUrls: 'https://i.gkd.li/i/31165755',
          exampleUrls: 'https://e.gkd.li/d7565e98-d424-49e1-a137-6b7b46c48cc7',
        },
      ],
    },
    {
      key: 34,
      name: '功能类-直播间抽奖弹窗',
      desc: '自动关闭直播间抽奖(福袋)结果',
      rules: [
        {
          activityIds:
            'com.bilibili.bililive.room.ui.roomv3.LiveRoomActivityV3',
          fastQuery: true,
          matches:
            '[text^="中奖名单"][visibleToUser=true] <(6-n) * <3 * - * -> @Image[desc=null][vid=null][text!=null][width<105 && height<104] <2 View[childCount=2] <<(1n-4) [id="app"] < WebView <<(1n-4) [vid="browser"]',
          snapshotUrls: 'https://i.gkd.li/i/34363614',
          exampleUrls: 'https://e.gkd.li/6559f724-c2e9-4f29-b13e-474ff78ead5d',
        },
      ],
    },
    {
      key: 35,
      name: '全屏广告-视频暂停时的广告',
      desc: 'x掉',
      rules: [
        {
          activityIds:
            'com.bilibili.ship.theseus.detail.UnitedBizDetailsActivity',
          matches: '@[clickable=true] > [desc="关闭暂停页"] + Button',
          snapshotUrls: 'https://i.gkd.li/i/35617837',
          exampleUrls: 'https://e.gkd.li/6caaac84-332b-4027-8f43-28cbf717c409',
        },
      ],
    },
    {
      key: 36,
      name: '局部广告-视频页直播预约横幅',
      desc: '关闭视频页中的直播预约横幅',
      rules: [
        {
          fastQuery: true,
          activityIds:
            'com.bilibili.ship.theseus.detail.UnitedBizDetailsActivity',
          matches:
            '[text*="直播"] +n [text="立即预约"] +n [vid="close"][clickable=true]',
          snapshotUrls: [
            'https://i.gkd.li/i/36207930',
            'https://i.gkd.li/i/36207988',
          ],
          exampleUrls: 'https://e.gkd.li/66b0381d-5735-47c7-a852-fbd0abe254b2',
        },
      ],
    },
  ],
});
