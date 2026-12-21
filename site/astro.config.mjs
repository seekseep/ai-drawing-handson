import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import handsonKit from 'handson-kit';

const repoUrl = 'https://github.com/seekseep/ai-drawing-handson';

export default defineConfig({
  site: 'https://seekseep.github.io',
  base: '/ai-drawing-handson',
  trailingSlash: 'always',
  integrations: [
    starlight({
      plugins: [
        handsonKit({
          repo: repoUrl,
          // 節ごとに別のアプリを作る。前の節から続くのは、次の 2 つだけ
          zipRootPerLecture: true,
          previousLectures: {
            '02-drawing/03-put-image': '02-drawing/02-draw-line',
            '04-scoring/01-get-image-from-canvas': '02-drawing/03-put-image',
          },
          // handsondo.dev にも同じ教材があるので、検索エンジンにはそちらを本物と伝える
          canonicalSite: 'https://handsondo.dev',
        }),
      ],
      title: 'AIお絵描きハンズオン',
      description: 'HTML・CSS・JavaScript と Canvas でお絵描きアプリを作り、OpenAI API で絵を採点する',
      locales: {
        root: { label: '日本語', lang: 'ja' },
      },
      sidebar: [
        { label: 'はじめに', link: '/' },
        { label: '進め方', link: '/getting-started/' },
        {
          // セットアップ用ページ（sections/*.md）。
          label: 'セットアップ',
          items: [
            { label: '開発ツール', link: '/tools/' },
          ],
        },
        // 章を追加したらここに足す。
        // Starlight v0.39+ では autogenerate を items 配列に入れる（label と autogenerate を同階層に書けない）。
        { label: '第1章 Webフロントエンドの基本', items: [{ autogenerate: { directory: '01-basic' } }] },
        { label: '第2章 お絵かきアプリ', items: [{ autogenerate: { directory: '02-drawing' } }] },
        { label: '第3章 OpenAI API の利用', items: [{ autogenerate: { directory: '03-open-ai' } }] },
        { label: '第4章 お絵かきの採点', items: [{ autogenerate: { directory: '04-scoring' } }] },
      ],
    }),
  ],
});
