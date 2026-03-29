# 本番デプロイ手順（今日やることチェックリスト）

Vercel + Supabase 前提。作業時間の目安は **30〜60 分**（OAuth・DNS の待ち時間は別）。

## 前提

- [ ] Supabase でプロジェクト作成済み（または本番用プロジェクトを決めた）
- [ ] Google Cloud Console で OAuth クライアント（Web）作成済み
- [ ] このリポジトリを GitHub（または GitLab）に push 済み

モノレポの場合は、Vercel の **Root Directory** を `bbt-app` に設定してください。

---

## 1. Supabase（データベース）

SQL エディタで **順に** 実行:

1. `supabase/migrations/001_initial.sql`
2. `supabase/migrations/002_period_flags.sql`
3. `supabase/migrations/003_period_end_date.sql`

## 2. Supabase（認証）

1. **Authentication → Providers → Google** を有効化  
   - Client ID / Secret を設定  
2. **Redirect URLs**（Google Cloud の「承認済みのリダイレクト URI」）に次を追加:  
   `https://<project-ref>.supabase.co/auth/v1/callback`  
3. **Authentication → URL Configuration**  
   - **Site URL**: いったん `http://localhost:3000` でも可。**本番 URL が決まったら必ず差し替え**  
   - **Redirect URLs** に次を両方入れる:  
     - `http://localhost:3000/**`  
     - `https://<あなたのVercelドメイン>/**`

## 3. GitHub に push

リポジトリのルートが「親フォルダ」でも「`bbt-app` のみ」でもよい。後者なら Vercel の Root Directory は空のまま。

```bash
git add -A
git status   # .env.local などシークレットが含まれていないか確認
git commit -m "Initial commit: ぽかぽか体温ノート"
git branch -M main
git remote add origin https://github.com/<user>/<repo>.git
git push -u origin main
```

## 4. Vercel

1. [vercel.com](https://vercel.com) で **Import** → リポジトリ選択  
2. **Root Directory**: `bbt-app`（モノレポのとき）  
3. **Environment Variables** を追加:  
   - `NEXT_PUBLIC_SUPABASE_URL`  
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`  
4. **Deploy**

デプロイ完了後に表示された URL（例: `https://xxx.vercel.app`）をコピーする。

## 5. 本番 URL を Supabase に反映

1. Supabase **Authentication → URL Configuration**  
   - **Site URL** を `https://xxx.vercel.app` に変更（推奨）  
   - **Redirect URLs** に `https://xxx.vercel.app/**` を追加（まだなら）  
2. 保存後、**シークレットウィンドウ**で本番 URL にアクセスし **Google ログイン**が通るか確認  

## 6. 動作確認（本番）

- [ ] ログイン・ログアウト  
- [ ] 体温・生理の保存  
- [ ] グラフ・カレンダー・共有招待（使う場合）  
- [ ] `/privacy`・`/terms` が開ける  

## 7. 任意の次の一手

- 独自ドメイン: Vercel でドメイン追加 → DNS 設定 → Supabase の Site URL / Redirect をドメインに合わせる  
- Google OAuth の「承認済みドメイン」にカスタムドメインを追加（必要なら）

---

## トラブルシュート

| 現象 | 確認 |
|------|------|
| ログイン後に `redirect` エラー | Supabase の Redirect URLs に `https://本番URL/**` があるか |
| 本番だけ DB エラー | 本番 Supabase にマイグレーション 001〜003 を流したか |
| ビルド失敗 | Node が Vercel デフォルトで足りるか、`package-lock.json` をコミットしているか |
