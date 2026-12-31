import { defineGkdGlobalGroups } from '@gkd-kit/define';
import * as appList from './globalDefaultApps';

export const OPEN_AD_ORDER = -10; // 开屏广告
export const UPDATE_PROMPT_ORDER = -9; // 更新提示
export const YOUTH_MODE_ORDER = -8; // 青少年模式

export default defineGkdGlobalGroups([
  {
    key: 0,
    name: '开屏广告-全局',
    desc: '关闭打开应用时的开屏广告',
    order: OPEN_AD_ORDER,
    fastQuery: true,
    matchTime: 10000,
    actionMaximum: 2,
    resetMatch: 'app',
    forcedTime: 10000,
    actionCdKey: 0,
    actionMaximumKey: 0,
    priorityTime: 10000,
    disableIfAppGroupMatch: '开屏广告',
    rules: [
      {
        key: 0,
        // 防止误触
        excludeMatches:
          '([text="Submit" || text="书签" || text="NEXT" || text="覆盖" || text*="阅读并同意" || text="跳过空白"][visibleToUser=true]) || ([text*="搜索" || text="历史记录" || text$="在搜"][text.length>3 && text.length<7][visibleToUser=true]) || ([text$="设置" || text*="跳过片"][text.length<10][visibleToUser=true]) || ([text^="选择"][text*="偏好" || text*="兴趣" || text*="喜好" || text*="行业"][text.length<10][visibleToUser=true])', //0️⃣
        anyMatches: [
          '[text*="跳过"][text.length<10][width<500 && height<300][visibleToUser=true]', //1️⃣
          '@[name$="View" || name$="LinearLayout"][clickable=true][childCount<3][width<300 && height<200] -(1,2) [text^="互动广告" || text="广告"][visibleToUser=true]', //2️⃣
          '[childCount=0][visibleToUser=true][width<500 && height<300][(text.length<10 && (text*="跳过" || text*="跳 过" || text*="跳過" || text~="(?is).*skip.*") && text!*="视频" && text!*="片头" && text!*="片尾") || (vid~="(?is).*skip.*" && vid!~="(?is).*video.*" && vid!~="(?is).*head.*" && vid!~="(?is).*tail.*" && !(text="帮助") && !(text="取消") && !(text*="退出")) || id$="tt_splash_skip_btn" || (desc.length<10 && (desc*="跳过" || desc*="跳過" || desc~="(?is).*skip.*"))]', //3️⃣
        ],
        snapshotUrls: [
          //2️⃣ 互动开屏广告
          'https://i.gkd.li/i/21617612',
          'https://i.gkd.li/i/23557410',
          'https://i.gkd.li/i/13198082', // [text="互动广告 | 已Wi-Fi预加载"]
          'https://i.gkd.li/i/35394224', // [text="广告"]
          'https://i.gkd.li/i/18668852', // 雷神加速器

          // text*="跳 过"
          'https://i.gkd.li/i/13421452',

          'https://i.gkd.li/i/24097095', // width<500
          'https://i.gkd.li/i/24766641', // height<300

          // 避免被excludeMatches匹配
          'https://i.gkd.li/i/24330969', // [text="搜索运单或服务"] 加 text.length<7 后被排除
          'https://i.gkd.li/i/24541384', // [text="设置"] 加 [visibleToUser=true] 后被排除
          'https://i.gkd.li/i/24588777', // 原先 [text*="隐私协议"] 会匹配,已删除
        ],
        excludeSnapshotUrls: [
          // 避免误触
          'https://i.gkd.li/i/19952277', // text="Submit"
          'https://i.gkd.li/i/23122415', // text="书签"
          'https://i.gkd.li/i/23225609', // text="NEXT"
          'https://i.gkd.li/i/27801562', // text="覆盖"
          'https://i.gkd.li/i/22634992', // text*="阅读并同意" , (text.length=40)
          'https://i.gkd.li/i/32416687', // text="跳过空白"
          'https://i.gkd.li/i/20946730', // text$="设置" text*="跳过片"
          'https://i.gkd.li/i/23741801', // text$="设置"
          'https://i.gkd.li/i/23741779', // text$="设置"
          'https://i.gkd.li/i/23051921', // [text^="选择"]  偏好
          'https://i.gkd.li/i/23742770', // [text^="选择"]  兴趣
          'https://i.gkd.li/i/23743049', // [text^="选择"]  喜好
          'https://i.gkd.li/i/23052289', // [text^="选择"]  行业

          // anyMatches 中的排除
          'https://i.gkd.li/i/15079224', // !(text*="退出")
          'https://i.gkd.li/i/17108010', // !(text="帮助")
          'https://i.gkd.li/i/18265000', // !(text="取消")
          'https://i.gkd.li/i/20949002', // vid!~="(?is).*video.*"
          'https://i.gkd.li/i/21617520', // text!*="视频"
          'https://i.gkd.li/i/25039297', // text*="跳过片"、text!*="片头"、text!*="片尾"、vid!~="(?is).*head.*"、vid!~="(?is).*tail.*"
        ],
      },
      {
        key: 1, // 字节(穿山甲)SDK
        anyMatches: [
          '@View[text=null][clickable=true][childCount=0][visibleToUser=true][width<200 && height<200] -(1,2) FrameLayout[text=null][desc=null][(childCount=1 && parent.childCount>2 && parent.getChild(parent.childCount.minus(1)).name$="TextView") || (childCount=3 && getChild(2).name$="TextView")] >(n+5) [text*="第三方应用" || text*="扭动手机" || text*="点击或上滑" || text*="省钱好物" || text*="扭一扭" || text*="落地页" || text*="三方APP"][visibleToUser=true]', //4️⃣
          '@View[text=null][clickable=true][childCount=0][visibleToUser=true][width<200 && height<200] <n FrameLayout[childCount>2 && childCount<6][text=null][desc=null] >(1,2) TextView[index=parent.childCount.minus(1)][childCount=0][visibleToUser=true][width<150 && width>height.times(2)]', //5️⃣ 无快查版
        ],
        snapshotUrls: [
          //4️⃣  (childCount=1 && parent.childCount>2 && parent.getChild(parent.childCount.minus(1)).name$="TextView")
          'https://i.gkd.li/i/19685971', // +(1,2)
          'https://i.gkd.li/i/19701216', // +(1,2)
          'https://i.gkd.li/i/20262130',
          'https://i.gkd.li/i/20768349',
          'https://i.gkd.li/i/20883248', // >(n+6)
          'https://i.gkd.li/i/23549504', // text*="扭一扭"
          'https://i.gkd.li/i/30968922', // 知乎
          'https://i.gkd.li/i/35850701', // text="点击到落地页或三方APP"
          'https://i.gkd.li/i/14546304', // >(n+5)

          //4️⃣  (childCount=3 && getChild(2).name$="TextView")
          'https://i.gkd.li/i/34136348',
          'https://i.gkd.li/i/34367435',
          'https://i.gkd.li/i/35538338',
          'https://i.gkd.li/i/34514159', // 豆瓣

          //5️⃣
          'https://i.gkd.li/i/13322227', // 百度贴吧(无快查)
          'https://i.gkd.li/i/31332983', // 知乎(无快查)
        ],
      },
      {
        key: 2, // 字节(穿山甲)SDK 新
        matches:
          '@ImageView[visibleToUser=true] < [childCount=1][width<200 && height<200] < ViewGroup[width>=720] <n ViewGroup[id=null][text=null][desc.length=6][childCount>3][parent.desc="virtualNode"] >(3,4,5) [text="广告" || text*="第三方应用" || text*="扭动手机" || text*="点击或上滑" || text*="省钱好物" || text*="扭一扭" || text="向上滑动" || text*="落地页" || text*="三方APP"][visibleToUser=true]', //6️⃣
        snapshotUrls: [
          'https://i.gkd.li/i/28050323', // AppShare
          'https://i.gkd.li/i/27380329', // 酷安
          'https://i.gkd.li/i/32141142', // 搜书大师
          'https://i.gkd.li/i/32436976', // QQ阅读
          'https://i.gkd.li/i/32437199', // QQ阅读
          'https://i.gkd.li/i/35126957', // Blued X
          'https://i.gkd.li/i/33348748', // WakeUp课程表
          'https://i.gkd.li/i/35778200', // 云成绩  [text="点击到落地页或三方APP"]
          'https://i.gkd.li/i/36686114', // 飞常准业内版
        ],
      },
    ],
    apps: [...appList.openAdBlackListAppIDs]
      .map((id) => ({ id, enable: false }))
      .concat(
        [...appList.openAdWhiteListAppIDs].map((id) => ({ id, enable: true })),
      ),
  },
  {
    key: 1,
    name: '更新提示-全局',
    desc: '关闭应用的更新弹窗',
    order: UPDATE_PROMPT_ORDER,
    fastQuery: true,
    matchTime: 10000,
    forcedTime: 10000,
    actionMaximum: 1,
    resetMatch: 'app',
    disableIfAppGroupMatch: '更新提示',
    rules: [
      {
        key: 0,
        excludeMatches:
          '([text*="全部"][text*="更新" || text*="忽略"][text.length<7][visibleToUser=true]) || ([text^="继续" || text^="仍然" || text*="权限"][text.length<6][visibleToUser=true]) || ([text*="来源"][visibleToUser=true])', //0️⃣
        matches: [
          '[text*="内测" || text*="测试版" || text*="新版" || text*="更新" || text*="升级" || text*="体验" || text*="內測" || text*="測試版" || text*="升級" || text*="體驗" || text*="Update" || text*="Upgrade" || text*="Experience"][text!*="自动" && text!*="自動" && text!*="成功" && text!*="失败" && text!*="失敗" && text!*="检查更新" && text!*="检测更新" && text!*="卸载" && name!$="EditText"][childCount=0][visibleToUser=true]', //1️⃣
          '[text*="更新" || text*="下载" || text*="安装" || text*="升级" || text*="查看" || text*="体验" || text*="确定" || text*="确认" || text*="应用市场"][text.length<6][childCount=0][visibleToUser=true]', //2️⃣
          '([text*="不再提醒" || text$="再说" || text$="拒绝" || text$="再想想" || text*="再看看" || text^="忽略" || text^="暂不" || text^="放弃" || text^="取消" || text$="不要" || text$="再說" || text$="暫不" || text$="拒絕" || text*="稍后" || text^="关闭" || text$="Later" || text^="Ignore" || text^="Not now" || text^="Cancel"][!(text*="取消"&&text*="忽略")][text.length<6][childCount=0][visibleToUser=true]) || ([vid="closeIv" || vid="iv_close" || vid="iv_cancel" || vid="close" || vid="Close" || vid="img_close" || vid="btn_close" || vid="ivCancel" || vid="tvCancel" || vid="cancel" || vid="Cancel" || vid="ivClose" || vid="imgClose" || vid="iv_negative" || vid="update_close_icon" || vid="btn_skip_update" || vid="dialog_close" || vid="im_dismiss" || vid="update_cancel_tv"][childCount=0][visibleToUser=true])', //3️⃣
        ],
        snapshotUrls: [
          'https://i.gkd.li/i/24158267', // text*="应用市场"
          'https://i.gkd.li/i/27428213', // vid="dialog_close"
          'https://i.gkd.li/i/27470927', // vid="im_dismiss"
          'https://i.gkd.li/i/32878161', // vid="btn_skip_update"
          'https://i.gkd.li/i/30968619', // OPPO天气
          'https://i.gkd.li/i/36363080', // 蚂蚁财富 "update_cancel_tv"
        ],
        excludeSnapshotUrls: [
          // 避免误触 (个别快照的appID已在全局更新提示黑名单)
          'https://i.gkd.li/i/17710149', //1️⃣  text!*="卸载"
          'https://i.gkd.li/i/19605413', //0️⃣3️⃣  [!(text*="取消"&&text*="忽略")][text.length<6]
          'https://i.gkd.li/i/19918544', //0️⃣3️⃣  [text.length<6]
          'https://i.gkd.li/i/20033908', //0️⃣
          'https://i.gkd.li/i/27942482', //1️⃣  name!$="EditText"   非输入框

          // [text^="继续" || text^="仍然"][text.length<6][visibleToUser=true]
          'https://i.gkd.li/i/16487278', //0️⃣,已不符合1️⃣
          'https://i.gkd.li/i/16487282', //0️⃣
          'https://i.gkd.li/i/16550275', //0️⃣,已不符合1️⃣3️⃣
          'https://i.gkd.li/i/20053957', //0️⃣
        ],
      },
    ],
    apps: [...appList.updateBlackListAppIDs]
      .map((id) => ({ id, enable: false }))
      .concat(
        [...appList.updateWhiteListAppIDs].map((id) => ({ id, enable: true })),
      ),
  },
  {
    key: 2,
    name: '青少年模式-全局',
    desc: '关闭应用的青少年模式弹窗',
    order: YOUTH_MODE_ORDER,
    fastQuery: true,
    matchTime: 10000,
    forcedTime: 10000,
    actionMaximum: 1,
    resetMatch: 'app',
    disableIfAppGroupMatch: '青少年模式',
    rules: [
      {
        key: 0,
        matches: [
          '[text*="青少年" || text*="未成年" || text*="儿童"][text*="模式" || text*="守护"][text.length<15][childCount=0][visibleToUser=true]',
          '[text*="知道了" || text*="我已知晓" || text*="已满" || text*="不再提" || text="关闭"][text.length<8][childCount=0][visibleToUser=true]',
        ],
        snapshotUrls: [
          'https://i.gkd.li/i/23427881', // 关闭
          'https://i.gkd.li/i/27382640', // 不再提示 (不是 "不再提醒")
        ],
      },
    ],
    apps: [...appList.yongBlackListAppIDs]
      .map((id) => ({ id, enable: false }))
      .concat(
        [...appList.yongWhiteListAppIDs].map((id) => ({ id, enable: true })),
      ),
  },
]);
