import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'dulang.chatai.can',
  name: 'AIPro',
  groups: [
    {
      key: 1,
      name: '通知提示-公告通知',
      desc: '点击[x]掉',
      matchTime: 10000,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          activityIds: 'com.androlua.Main',
          matches:
            '@[desc="close"][clickable=true] <n [text*="公告通知"] < AlertDialog',
          snapshotUrls: 'https://i.gkd.li/i/35746566',
          exampleUrls: 'https://e.gkd.li/26e56c0f-3a9c-4ce4-87dc-9ad45980d937',
        },
      ],
    },
  ],
});
