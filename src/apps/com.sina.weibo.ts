import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.sina.weibo',
  name: '微博',
  groups: [
    {
      key: 8,
      name: '全屏广告-弹窗广告',
      fastQuery: true,
      rules: [
        {
          key: 3,
          activityIds: '.feed.MPDialogActivity',
          matches:
            'WebView[text="Wbox"] > View[childCount=1] >(1,2) View[childCount=2] > @TextView[clickable=true][visibleToUser=true][childCount=0][index=1][width<200] <<n [vid="container"]',
          snapshotUrls: [
            'https://i.gkd.li/i/14969848',
            'https://i.gkd.li/i/16944794',
            'https://i.gkd.li/i/19807700',
          ],
        },
        {
          key: 4,
          activityIds: '.feed.MPDialogActivity',
          matches:
            '@Image[text="close"] < View[childCount=4] <2 * <<n [vid="container"]',
          snapshotUrls: 'https://i.gkd.li/i/14033735',
        },
      ],
    },
    {
      key: 9,
      name: '权限提示-通知权限',
      desc: '自动点击暂不开启',
      fastQuery: true,
      rules: [
        {
          key: 0,
          activityIds: '.notifyguidev2.NotifyGuideV2Activity',
          matches: '[text="暂不开启"][visibleToUser=true]',
          snapshotUrls: 'https://i.gkd.li/i/18342279',
        },
        {
          key: 1,
          activityIds: '.notifyguidev2.NotifyGuideV2Activity',
          matches: '@[vid="bt_cancel"][clickable=true]',
          snapshotUrls: 'https://i.gkd.li/i/36554828',
        },
      ],
    },
    {
      key: 14,
      name: '权限提示-定位权限',
      fastQuery: true,
      actionMaximum: 1,
      resetMatch: 'app',
      actionMaximumKey: 0,
      rules: [
        {
          key: 0,
          activityIds: ['.MainTabActivity', '.utils.WeiboDialog$CustomDialog'],
          matches: '@[text="以后再说"] +2 [text="去开启"]',
          snapshotUrls: [
            'https://i.gkd.li/i/13218093',
            'https://i.gkd.li/i/13003311',
          ],
        },
        {
          key: 1,
          activityIds: '.MainTabActivity',
          matches: '@[vid="btn_close"] +2 [text="使用您的位置信息"]',
          snapshotUrls: 'https://i.gkd.li/i/13255595',
        },
      ],
    },
    {
      key: 17,
      name: '分段广告-信息流广告',
      desc: '点击关闭-点击[不感兴趣/不想看到此类内容]',
      fastQuery: true,
      activityIds: [
        '.feed.DetailWeiboActivity',
        '.feed.detailrefactor.DetailPageActivity',
        '.feed.SubCommentActiity',
        '.feed.halfcontainer.HalfContainerPageActivity',
      ],
      rules: [
        {
          key: 0,
          matches:
            '@[vid="ll_close" || vid="closeButton"] > [text="广告"][visibleToUser=true]',
          snapshotUrls: [
            'https://i.gkd.li/i/13852321',
            'https://i.gkd.li/i/19526000',
            'https://i.gkd.li/i/21828244',
            'https://i.gkd.li/i/24291704',
            'https://i.gkd.li/i/19538265', // closeButton
          ],
          exampleUrls: 'https://e.gkd.li/a3d4a9fb-43a0-46e0-a073-13d9691beb19',
        },
        {
          key: 1,
          matches:
            'RelativeLayout >2 ImageView[vid="right_top_tag" || vid="iv_ad_x"][clickable=true][visibleToUser=true][width<200]',
          snapshotUrls: [
            'https://i.gkd.li/i/14210775',
            'https://i.gkd.li/i/22275086',
          ],
          exampleUrls: 'https://e.gkd.li/f0d15b65-21f5-4398-9d24-da858ea34a8b',
        },
        {
          key: 3,
          matches: [
            '[vid="left_img_ad_container"][visibleToUser=true]',
            '[vid="close"][visibleToUser=true]',
          ],
          snapshotUrls: [
            'https://i.gkd.li/i/13635551',
            'https://i.gkd.li/i/19525985',
          ],
        },
        {
          key: 6,
          matches:
            '@[name$="FrameLayout" || name$="ImageView"][clickable=true][childCount<2][width<50 && height<50] <<n [name$="Layout"] -(1,2) [visibleToUser=true] >(1,3) [vid="shareLayout_0"]',
          snapshotUrls: [
            'https://i.gkd.li/i/21166775',
            'https://i.gkd.li/i/21828269',
            'https://i.gkd.li/i/31557775',
          ],
          exampleUrls: 'https://e.gkd.li/83586a40-3c41-460a-acab-248517589fe5',
        },

        // 预留key
        {
          preKeys: [0, 1, 3, 6],
          key: 90,
          matchRoot: true,
          anyMatches: [
            '[text$="不感兴趣"][clickable=true]',
            '@LinearLayout[clickable=true] >2 [text="不感兴趣" || text="不想看到此类内容"]',
          ],
          snapshotUrls: [
            'https://i.gkd.li/i/13852322',
            'https://i.gkd.li/i/13958782',
            'https://i.gkd.li/i/16785777',
            'https://i.gkd.li/i/14730274',
            'https://i.gkd.li/i/19551451',
            'https://i.gkd.li/i/20710958',
            'https://i.gkd.li/i/21828246',
          ],
        },
      ],
    },
    {
      key: 18,
      name: '评价提示-APP评分弹窗',
      desc: '点击关闭',
      fastQuery: true,
      matchTime: 10000,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          activityIds: '.MainTabActivity',
          matches: '@[text="不了，谢谢"] +4 [text="喜欢，给好评"]',
          snapshotUrls: 'https://i.gkd.li/i/13620220',
        },
      ],
    },
    {
      key: 19,
      name: '功能类-自动点击查看原图',
      rules: [
        {
          fastQuery: true,
          activityIds: '.photoalbum.imageviewer.ImageViewer',
          matches: '@LinearLayout >3 [vid="tv_dialog_item"][text^="原图"]',
          snapshotUrls: 'https://i.gkd.li/i/13929119',
        },
      ],
    },
    {
      key: 20,
      name: '功能类-超话自动签到',
      fastQuery: true,
      rules: [
        {
          key: 0,
          name: '点击签到',
          activityIds: '.supergroup.SGPageActivity',
          // excludeMatches: ['[text="关注"]', '[text="Follow"]'], 此写法会导致误触
          matches: [
            'ViewGroup[childCount=2] > [text="管理"][visibleToUser=true]',
            '[text="签到" || text="Sign in"] < [vid="right_button"][visibleToUser=true]',
          ],
          snapshotUrls: [
            'https://i.gkd.li/i/15092999',
            'https://i.gkd.li/i/15092970', // 未关注超话防止误触
            'https://i.gkd.li/i/15136801',
          ],
        },
        {
          key: 1,
          name: '取消勾选[接收本超话签到提醒推送]',
          activityIds: '.supergroup.pagepop.PagePopActivity',
          matches: '@[checked=true] < * > [text="接收本超话签到提醒推送"]',
          snapshotUrls: 'https://i.gkd.li/i/15103524',
        },
        {
          key: 2,
          name: '关闭签到成功弹窗',
          activityIds: '.supergroup.pagepop.PagePopActivity',
          matches: ['[text^="连续签到"]', '[vid="iv_close_v2"]'],
          snapshotUrls: [
            'https://i.gkd.li/i/15103524',
            'https://i.gkd.li/i/15136825',
            'https://i.gkd.li/i/15136842',
          ],
        },
      ],
    },
    {
      key: 22,
      name: '功能类-超话一键签到',
      desc: '点击[一键签到]',
      rules: [
        {
          fastQuery: true,
          activityIds: '.supergroup.generic.GenericChannelActivity',
          matches: [
            '[text*="一键签到"][visibleToUser=true]',
            '[vid="checkinBtn"][visibleToUser=true]',
          ],
          exampleUrls: 'https://e.gkd.li/3fad288d-ba21-44ed-8ebe-f9b4cbde1d3c',
          snapshotUrls: 'https://i.gkd.li/i/16420751',
        },
      ],
    },
    {
      key: 23,
      name: '其他-关闭猪手提示',
      desc: '点击[取消]',
      rules: [
        {
          fastQuery: true,
          activityIds: '.MainTabActivity',
          matches: ['[text^="猪手超话自动签到失败"]', '[text="取消"]'],
          exampleUrls: 'https://e.gkd.li/92e08aea-ae70-4ea8-be65-442f8e2e423d',
          snapshotUrls: 'https://i.gkd.li/i/16827119',
        },
      ],
    },
    {
      key: 24,
      name: '功能类-关闭点赞时的验证',
      rules: [
        {
          activityIds: '.geetest.GeetCheckActivityForNet',
          matches:
            'Button[text^="关闭验证"][clickable=true][visibleToUser=true]',
          exampleUrls: 'https://e.gkd.li/7a8ed873-a6e8-4260-9f5c-3ff05d5788db',
          snapshotUrls: 'https://i.gkd.li/i/16827853',
        },
      ],
    },
    {
      key: 25,
      name: '功能类-关主页自动切换到[关注的人]TAB',
      actionMaximum: 1,
      rules: [
        {
          fastQuery: true,
          activityIds: '.flowbusiness.commonpage.FlowCommonPageActivity',
          matches: '@[clickable=true] >2 [text="关注的人"][visibleToUser=true]',
          exampleUrls: 'https://e.gkd.li/6ef5bbf7-bb11-4cbb-b46b-bdc7c333a617',
          snapshotUrls: 'https://i.gkd.li/i/18423013',
        },
      ],
    },
    {
      key: 26,
      name: '分段广告-评论区博主内容推荐',
      desc: '点击关闭-点击[不感兴趣]/[不想看到此类内容]',
      fastQuery: true,
      activityIds: [
        '.feed.detailrefactor.DetailPageActivity',
        '.story.gallery.feed.StoryFeedCommentsActivity2',
      ],
      rules: [
        {
          key: 0,
          matches: '@[vid="ll_close"] > [text="推荐"][visibleToUser=true]',
          snapshotUrls: [
            'https://i.gkd.li/i/19551850',
            'https://i.gkd.li/i/19552278',
          ],
        },
        {
          preKeys: [0],
          matchRoot: true,
          matches: '[text$="不感兴趣"][clickable=true]',
          snapshotUrls: [
            'https://i.gkd.li/i/19551857',
            'https://i.gkd.li/i/19552282',
            'https://i.gkd.li/i/24211723',
          ],
        },
      ],
    },
    {
      key: 27,
      name: '分段广告-评论区荐读',
      fastQuery: true,
      activityIds: [
        '.feed.detailrefactor.DetailPageActivity',
        '.feed.DetailWeiboActivity',
        '.feed.halfcontainer.HalfContainerPageActivity',
      ],
      rules: [
        {
          key: 0,
          matches: '@[vid="ll_close"] > [text="荐读"][visibleToUser=true]',
          exampleUrls: 'https://e.gkd.li/bab872e2-6967-49f5-8443-46af8f225d8f',
          snapshotUrls: [
            'https://i.gkd.li/i/21828298',
            'https://i.gkd.li/i/24237728',
            'https://i.gkd.li/i/24291674',
          ],
        },
        {
          preKeys: [0],
          matches: '[text$="不感兴趣"][visibleToUser=true]',
          exampleUrls: 'https://e.gkd.li/4d35d427-f6ab-42bf-a369-65c5b602fcdf',
          snapshotUrls: 'https://i.gkd.li/i/21828292',
        },
      ],
    },
    {
      key: 28,
      name: '全屏广告-小组件弹窗',
      desc: '点击[暂不添加]跳过组件引导',
      rules: [
        {
          fastQuery: true,
          activityIds:
            '.extlibui.appwidget.business.install.WidgetInstallDialogActivity',
          matches: [
            '[text*="小组件"][visibleToUser=true]',
            '[vid="tv_refuse"][clickable=true]',
          ],
          snapshotUrls: 'https://i.gkd.li/i/35392812',
          exampleUrls: 'https://e.gkd.li/41feacfb-053c-410f-880f-ac8b8d31d607',
        },
      ],
    },
    {
      key: 29,
      name: '全屏广告-发现页弹窗',
      desc: '点击×关闭发现页的弹窗',
      rules: [
        {
          matchRoot: true,
          actionMaximum: 1,
          resetMatch: 'match',
          activityIds: '.MainTabActivity',
          matches:
            '@[clickable=true][width<114 && height<114] < [index=parent.childCount.minus(1)] <n * -> FrameLayout[childCount=1][getChild(childCount.minus(1)).desc="广告"][visibleToUser=true] -n * <<(10-n) [id="android:id/content"]',
          snapshotUrls: [
            'https://i.gkd.li/i/35392878',
            'https://i.gkd.li/i/35441180',
          ],
          exampleUrls: 'https://e.gkd.li/6156ade7-09c6-48f6-897e-4e701f648b2e',
        },
      ],
    },
    {
      key: 30,
      name: '其他-关闭关注提示',
      desc: '点击×关闭推荐关注横幅和铁粉关系提示',
      fastQuery: true,
      activityIds: '.search.searchv3.SearchActivityV2',
      rules: [
        {
          key: 0,
          name: '推荐关注',
          matches:
            '[vid="btnFollow"][clickable=true] - [childCount=2] - [vid="wbAvatar"][visibleToUser=true] < [childCount=3] + [vid="close_layout"][clickable=true]',
          snapshotUrls: 'https://i.gkd.li/i/35419581',
          exampleUrls: 'https://e.gkd.li/aeacd3ec-8c8a-44ed-9908-a466c7067046',
        },
        {
          key: 1,
          name: '铁粉关系',
          matches:
            '[vid="ivTipIcon"] + [vid="tvTipMsg"][text*="铁粉关系" && text$="查看详情"][visibleToUser=true] + [vid="ivClose"][clickable=true]',
        },
      ],
    },
    {
      key: 31,
      name: '全屏广告-连续签到弹窗',
      desc: '用户任务中心, 点击x掉弹窗',
      rules: [
        {
          fastQuery: true,
          activityIds: '.browser.WeiboBrowser',
          matches:
            '@TextView <3 View < View <2 WebView[text="用户任务中心"] < WebView < [vid="webview_container"]',
          snapshotUrls: 'https://i.gkd.li/i/35618150',
          exampleUrls: 'https://e.gkd.li/d1c32315-a360-440d-8a87-d0e810a01377',
        },
      ],
    },
    {
      key: 32,
      name: '全屏广告-超话头衔收集瓶弹窗',
      desc: '点击×掉',
      rules: [
        {
          fastQuery: true,
          activityIds: '.page.ProfileInfoActivity',
          matches:
            '@[clickable=true][childCount=1][width<120 && height<120] <2 [vid="pd_mullottie_content"]',
          snapshotUrls: 'https://i.gkd.li/i/35876279',
          exampleUrls: 'https://e.gkd.li/6b901a1b-9664-46d1-8ba3-02697116cc81',
        },
      ],
    },
    {
      key: 33,
      name: '全屏广告-优质博主推荐弹窗',
      desc: '点击×掉',
      rules: [
        {
          fastQuery: true,
          activityIds: '.page.recommend.AccountRecommendActivity',
          matches:
            '@Button[vid="recommend_close_activity"][clickable=true][width<160 && height<160]',
          snapshotUrls: 'https://i.gkd.li/i/36386968',
          exampleUrls: 'https://e.gkd.li/f1d81d1d-17f6-40b8-8a66-5a78c7872295',
        },
      ],
    },
  ],
});
