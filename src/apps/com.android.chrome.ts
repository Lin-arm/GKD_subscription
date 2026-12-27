import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.android.chrome',
  name: 'Chrome',
  groups: [
    {
      key: 1,
      name: '功能类-文件可能有害-点击[仍然下载]',
      desc: '警告⚠️：会跳过有害文件警告，请谨慎开启',
      fastQuery: true,
      activityIds: [
        'org.chromium.chrome.browser.ChromeTabbedActivity',
        'org.chromium.chrome.browser.app.download.home.DownloadActivity',
      ],
      actionCd: 150, // 150ms/次
      actionDelay: 600, //[chrome有600ms延迟保护](https://chatgpt.com/share/6b3166be-f314-83ee-9146-880422533884)
      rules: [
        {
          matches: [
            '[text="文件可能有害"][visibleToUser=true]',
            '[text="仍然下载"][clickable=true]',
          ],
          snapshotUrls: [
            'https://i.gkd.li/i/24863365',
            'https://i.gkd.li/i/36614288',
          ],
          exampleUrls: 'https://e.gkd.li/7fd28568-a614-4dea-8928-56a20c5780b6',
        },
      ],
    },
    {
      key: 2,
      name: '功能类-下载-自动确认',
      desc: '要从此网站下载吗? -> [下载]',
      fastQuery: true,
      activityIds: [
        'org.chromium.chrome.browser.ChromeTabbedActivity',
        'org.chromium.chrome.browser.app.download.home.DownloadActivity',
      ],
      actionCd: 150, // 150ms/次
      actionDelay: 600, //[chrome有600ms延迟保护](https://chatgpt.com/share/6b3166be-f314-83ee-9146-880422533884)
      rules: [
        {
          matches: [
            '[text="要从此网站下载吗？"][visibleToUser=true]',
            '[vid="positive_button"][clickable=true]',
          ],
          snapshotUrls: 'https://i.gkd.li/i/36899163',
          exampleUrls: 'https://e.gkd.li/22712625-dce2-40ec-96a2-469b2d9ab28b',
        },
      ],
    },
  ],
});
