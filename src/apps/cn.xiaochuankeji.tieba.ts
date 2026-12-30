import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'cn.xiaochuankeji.tieba',
  name: '最右',
  groups: [
    {
      key: -1,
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
          matches:
            '[text*="跳过"][text.length<10][width<500 && height<300][visibleToUser=true]',
          snapshotUrls: [
            'https://i.gkd.li/i/15858014',
            'https://i.gkd.li/i/15858024',
          ],
        },
        {
          key: 104, //全局开屏-选择器4️⃣
          matches:
            '@View[text=null][clickable=true][childCount=0][visibleToUser=true][width<200 && height<200] -(1,2) FrameLayout[text=null][desc=null][(childCount=1 && parent.childCount>2 && parent.getChild(parent.childCount.minus(1)).name$="TextView") || (childCount=3 && getChild(2).name$="TextView")] >(n+5) [text*="第三方应用" || text*="扭动手机" || text*="点击或上滑" || text*="省钱好物" || text*="扭一扭" || text*="落地页" || text*="三方APP"][visibleToUser=true]',
          snapshotUrls: 'https://i.gkd.li/i/15858023',
        },
        {
          key: 2,
          name: '坐标点击[跳过]',
          position: {
            left: 'width * 0.8903',
            top: 'width * 0.1342',
          },
          matches: '[vid="contentView"][visibleToUser=true]',
          snapshotUrls: [
            'https://i.gkd.li/i/15856190',
            'https://i.gkd.li/i/15858008',
          ],
        },
        {
          key: 3,
          activityIds: '.media.browse.MediaActivity',
          matches:
            'RelativeLayout[childCount=7] > @[vid="ms_skipView"][visibleToUser=true] + LinearLayout[vid="ms_shakeRoot"] > [text*="点击按钮"] ',
          exampleUrls: 'https://e.gkd.li/4958c49b-32d2-4b99-865a-e39fb7183b98',
          snapshotUrls: 'https://i.gkd.li/i/25619083',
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
      matchTime: 10000,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          activityIds: '.ui.home.setting.SettingActivity',
          matches:
            '[vid="btn_ok"][text^="马上升级"] + [vid="btn_cancel"][text="取消"]',
          snapshotUrls: 'https://i.gkd.li/i/12660882',
        },
      ],
    },
    {
      key: 3,
      name: '分段广告-评论区卡片广告',
      fastQuery: true,
      activityIds: '.ui.post.postdetail.PostDetailActivity',
      rules: [
        {
          key: 1,
          matches: '[vid="adLabelView"] + [vid="iv_close"][clickable=true]',
          snapshotUrls: [
            'https://i.gkd.li/i/24209546',
            'https://i.gkd.li/i/24380002',
          ],
        },
        {
          preKeys: [1],
          matches: '@[clickable=true] >2 [text="不感兴趣"][visibleToUser=true]',
          snapshotUrls: 'https://i.gkd.li/i/21334232',
        },
      ],
    },
    {
      key: 10,
      name: '权限提示-通知权限',
      desc: '系统通知弹窗，点击暂不开启',
      matchTime: 10000,
      actionMaximum: 1,
      resetMatch: 'app',
      activityIds: '.ui.home.page.PageMainActivity',
      rules: [
        {
          key: 1,
          matches:
            '[vid="confirm"][text="打开通知"] + [vid="cancel"][text="暂不开启"]',
          snapshotUrls: 'https://i.gkd.li/i/12660823',
        },
        {
          key: 2,
          matches: '[text^="开启通知"] +2 [vid="tips_close"]',
          snapshotUrls: 'https://i.gkd.li/i/12660851',
        },
      ],
    },
  ],
});
