import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.kylin.read',
  name: '红果免费漫剧',
  groups: [
    {
      key: 1,
      name: '功能类-[上滑]继续观看剧集',
      desc: '出现 广告 时上滑跳过',
      rules: [
        {
          fastQuery: true,
          activityIds:
            'com.dragon.read.component.shortvideo.impl.fullscreen.ShortSeriesLandActivity',
          swipeArg: {
            start: {
              x: 'screenWidth/2',
              y: 'screenHeight * 0.7',
            },
            end: {
              x: 'screenWidth/2',
              y: 'screenHeight * 0.3',
            },
            duration: 200,
          },
          matches:
            '@[desc="广告"][visibleToUser=true] < [index=parent.childCount.minus(1)] <n ViewGroup < FrameLayout < FrameLayout < * < [vid="container"]',
          snapshotUrls: 'https://i.gkd.li/i/36392050',
          exampleUrls: 'https://e.gkd.li/090a6c08-9e4b-4544-810f-b0283fc5abeb',
        },
      ],
    },
  ],
});
