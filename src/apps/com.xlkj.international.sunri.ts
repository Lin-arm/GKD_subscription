import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.xlkj.international.sunri',
  name: 'Sunri',
  groups: [
    {
      key: 1,
      name: '全屏广告',
      desc: 'x掉',
      rules: [
        {
          fastQuery: true,
          activityIds: 'com.ihd.ihardware.MainV2Activity',
          matches: '[vid="ad_close"][clickable=true]',
          snapshotUrls: 'https://i.gkd.li/i/35695694',
          exampleUrls: 'https://e.gkd.li/d41f7e81-431f-4aa2-b524-4c034943ac57',
        },
      ],
    },
  ],
});
