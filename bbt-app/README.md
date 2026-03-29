# ぽかぽか体温ノート

Next.js + Supabase + Vercel 想定の基礎体温・生理記録 PWA です。Google ログイン、パートナー閲覧専用共有、見せる用サマリー、オフライン時の一時キューに対応しています。

## セットアップ

### 1. 依存関係

```bash
npm install
```

### 2. Supabase プロジェクト

1. [Supabase](https://supabase.com) でプロジェクトを作成
2. SQL エディタで `supabase/migrations/001_initial.sql` を実行
3. 続けて `supabase/migrations/002_period_flags.sql` を実行（`daily_entries` に生理フラグ列を追加）
4. 続けて `supabase/migrations/003_period_end_date.sql` を実行（`period_starts` に `end_date` 列を追加）
5. **Authentication → Providers** で **Google** を有効化  
   - [Google Cloud Console](https://console.cloud.google.com/) で OAuth クライアント（Web）を作成  
   - リダイレクト URI に `https://<project-ref>.supabase.co/auth/v1/callback` を追加  
   - Client ID / Secret を Supabase に登録
6. **Authentication → URL Configuration**  
   - **Site URL**: 本番 URL（例: `https://xxx.vercel.app`）  
   - **Redirect URLs**: `http://localhost:3000/**` と本番 URL を追加

### 3. 環境変数

`.env.local.example` をコピーして `.env.local` を作成:

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=（anon public）
```

### 4. 開発サーバー

```bash
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開きます。

## 本番まで一気に（今日の手順）

**[DEPLOY.md](./DEPLOY.md)** に、Supabase マイグレーション・Google OAuth・GitHub push・Vercel・Redirect URL のチェックリストをまとめています。リポジトリのルートが親フォルダで `bbt-app` がサブディレクトリのときは、Vercel の **Root Directory** を `bbt-app` に指定してください。

公開ページ: `/privacy`（プライバシー）・`/terms`（利用規約）。ログイン画面から双方にリンクしています。

## デプロイ（Vercel・要約）

1. GitHub 等にリポジトリを push（`.env.local` はコミットしない）
2. Vercel でインポートし、環境変数に `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` を設定
3. Supabase の **Site URL** と **Redirect URLs** に本番 `https://（VercelのURL）/**` を追加

## スタック

- Next.js (App Router) + TypeScript + Tailwind CSS 4
- Supabase（Auth / Postgres / Row Level Security）
- recharts（体温グラフ）
- PWA: `public/manifest.json` + `public/sw.js`（最小）

## パートナー招待（招待リンク）

- 記録者は **設定 → 共有設定 → 招待リンクを発行** で URL をコピーし、パートナーに送ります（`https://（あなたのサイト）/invite/（トークン）`）。
- パートナーがリンクを開くと、未ログインなら Google ログインへ誘導され、ログイン後に **自動で共有が有効**になります（別途サイトの説明やコードのコピペは不要）。
- リンクは **パスワードと同様に秘密**です。知っている人だけが共有を受け取れます。LINE などに貼る場合は送り先に注意してください。
- リンクが開けない場合は、設定画面の折りたたみ「コードだけ」や手入力欄でも同じトークンを使えます。

## 注意

本アプリは医療機器・医療行為を行うものではありません。予測表示は参考情報です。
