import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'dulang.chatai.can',
  name: 'AIPro',
  groups: [
    {
      key: 1,
      name: '通知提示-公告通知',
      desc: '点击[今日内不再提示]',
      matchTime: 10000,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          action: 'clickCenter', //不响应 clickable 点击事件
          actionDelay: 500,
          activityIds: 'com.androlua.Main',
          matches:
            '@[text="今日内不再提示"][clickable=true] -n [text*="公告通知"] < AlertDialog',
          snapshotUrls: 'https://i.gkd.li/i/35746566',
          exampleUrls: 'https://e.gkd.li/26e56c0f-3a9c-4ce4-87dc-9ad45980d937',
        },
      ],
    },
  ],
});
