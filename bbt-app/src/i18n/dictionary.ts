import type { Locale } from "./types";

/** Flat message keys shared by ja / en */
export type MessageKey = keyof typeof jaMessages;

const jaMessages = {
  "meta.title": "ぽかぽか体温ノート",

  "nav.brandWarm": "ぽかぽか",
  "nav.brandTemp": "体温",
  "nav.brandNote": "ノート",
  "nav.mainMenuAria": "メインメニュー",
  "nav.calendar": "カレンダー",
  "nav.chart": "グラフ",
  "nav.cycles": "周期",
  "nav.summary": "見せる用",
  "nav.settings": "設定",
  "nav.partnerBanner":
    "閲覧のみモード：パートナーの記録を表示しています（編集はできません）",
  "nav.partnerViewRecords": "パートナーの記録を見る",
  "nav.backToMine": "自分の記録に戻る",
  "nav.signedInFallback": "ログイン中",
  "nav.langSwitchAria": "表示言語を切り替える",

  "calendar.prevMonth": "前月",
  "calendar.nextMonth": "翌月",
  "calendar.hintReadOnly": "閲覧のみ",
  "calendar.hintEdit":
    "日付をタップすると入力できます。体温・性行為・メモ・生理の開始日／終了日は「保存する」で一度に反映されます。",
  "calendar.ariaPeriod": "生理中",
  "calendar.ariaIntercourse": "性行為あり",
  "calendar.periodStampTitle": "生理中",
  "calendar.intercourseStampTitle": "性行為あり",

  "entry.subtitle": "この日の入力",
  "entry.close": "閉じる",
  "entry.loading": "読み込み中…",
  "entry.tempLabel": "基礎体温（℃）",
  "entry.tempPlaceholder": "例 36.45",
  "entry.timeLabel": "測定時刻（任意）",
  "entry.intercourse": "性行為があった",
  "entry.periodTitle": "生理（開始日・終了日）",
  "entry.periodHelp":
    "どちらも「保存する」でまとめて反映されます。未入力にして保存すると、この日に紐づく生理記録を削除します。",
  "entry.periodStart": "生理開始日",
  "entry.periodEndOptional": "生理終了日（任意）",
  "entry.memoLabel": "メモ（任意）",
  "entry.save": "保存する",
  "entry.saving": "保存中…",
  "entry.msgOwnDataOnly": "保存できるのは自分の記録だけです。",
  "entry.msgInvalidTemp": "体温は数字で入力してください。",
  "entry.msgEndBeforeStart": "生理終了日は開始日以降にしてください。",
  "entry.msgOfflineQueued":
    "オフライン中のため端末に保存しました。オンライン復帰時に自動反映します。",
  "entry.msgUpsertFail": "保存できませんでした（端末に一時保存しました）。詳細: {detail}",
  "entry.msgPeriodPartialFail": "体温は保存できましたが、生理の保存に失敗しました。",
  "entry.msgSaved": "保存しました。",

  "chart.title": "体温グラフ",
  "chart.subtitle":
    "表示は常に {days} 日分の幅です。データがない日は空欄のまま繋がります。",
  "chart.range30": "30日",
  "chart.range60": "60日",
  "chart.range90": "90日",
  "chart.rowPeriod": "生理",
  "chart.rowIntercourse": "性行為",
  "chart.scrollHint":
    "横軸は約30日分が画面幅に収まる目安です。縦軸の目盛りと行ラベルは左側に固定され、横スクロールしても動きません。データ期間が長いときは右側だけがスクロールします。体温のY軸は 35.5〜37.5℃ です。",

  "chartSection.pickDateLabel": "日付を指定して入力",
  "chartSection.openEntry": "この日を入力",
  "chartSection.loadingChart": "グラフを読み込み中…",
  "chartSection.hintNoPoints":
    "この期間にまだ体温の点がありません。上の日付入力か、グラフの点をタップして登録できます。",
  "chartSection.hintChart":
    "実測同士の間に欠測が 1〜2 日あるときは、見やすさのため線でつなぎます（補間。ツールチップに表示）。欠測が 3 日以上続くと線は切れます。点をクリックすると入力ポップアップが開きます。",

  "tempChart.tooltipRecorded": "体温（記録）",
  "tempChart.tooltipInterpolated":
    "表示用の補間（未記録日を 1〜2 日まで繋ぐ）",
  "tempChart.tooltipLabelWithCycle": "{date} · 周期{n}日目",

  "prediction.needMore":
    "生理開始日を2回以上記録すると、次回生理日・排卵の目安を表示できます。",
  "prediction.nextNear":
    "前回からの間隔では次回生理の目安日がすでに近い、または過ぎています。生理開始を記録し直すと予測が更新されます。",
  "prediction.avgBased":
    "直近{recentLength}周期の平均 {avgRounded} 日から算出した参考値です。医療判断には使わず、気分の目安としてご利用ください。",

  "summary.title": "見せる用サマリー",
  "summary.intro":
    "表示する項目を選んでから、印刷ダイアログで PDF 保存もできます。性行為などを消した状態で渡せます。",
  "summary.toggleTemp": "体温",
  "summary.toggleIntercourse": "性行為",
  "summary.toggleNote": "メモ",
  "summary.togglePrediction": "予測",
  "summary.togglePeriods": "生理（期間）",
  "summary.print": "印刷 / PDF 保存",
  "summary.printHintMobile":
    "印刷はブラウザの「共有」メニューから印刷を選ぶことでも可能です。",
  "summary.predictionHeading": "予測（参考）",
  "summary.predictionNextPeriod": "次回生理（目安）",
  "summary.predictionOvulation": "排卵（目安）",
  "summary.periodHeading": "生理期間",
  "summary.periodEndMissing": "～（終了未入力）",
  "summary.tableHeading": "日付一覧（直近90日に登録がある日）",
  "summary.colDate": "日付",
  "summary.colTemp": "体温",
  "summary.colIntercourse": "性行為",
  "summary.colNote": "メモ",
  "summary.periodTag": "生理",
  "summary.yesIntercourse": "あり",
  "summary.noRows": "表示する行がありません。",
  "summary.disclaimer": "本サマリーは診断・治療目的ではありません。",
  "summary.toggleOn": "ON",
  "summary.toggleOff": "OFF",

  "settings.title": "設定",
  "settings.shareHeading": "共有設定",
  "settings.shareIntroBefore": "パートナー共有を許可すると、",
  "settings.shareIntroStrong1": "体温・生理予測などの記録内容が",
  "settings.shareIntroMid": "、招待した相手の Google アカウントから",
  "settings.shareIntroStrong2": "閲覧のみ",
  "settings.shareIntroAfter":
    "で見えるようになります。共有の解除はいつでもこのページからできます。",
  "settings.inviteHeading": "パートナーを招待する",
  "settings.inviteHelpBefore": "招待用の URL を発行します。相手には",
  "settings.inviteHelpStrong": "この URL を送るだけ",
  "settings.inviteHelpAfter":
    "で十分です（開くと Google ログイン後、自動で共有が有効になります）。",
  "settings.createInvite": "招待リンクを発行",
  "settings.inviteUrlLabel": "招待用URL（これを送る）",
  "settings.copyInvite": "招待用URLをコピー",
  "settings.copied": "コピーしました！",
  "settings.detailsSummary": "リンクが使えない場合（コードだけ）",
  "settings.detailsBody":
    "下の UUID を設定画面の「招待コード」欄に貼り付けても同じです。",
  "settings.partnerReceiveHeading": "パートナー側の操作（招待を受け取る）",
  "settings.partnerReceiveBefore": "通常はパートナーから届いた",
  "settings.partnerReceiveStrong": "招待用URLをタップ",
  "settings.partnerReceiveAfter":
    "するだけで完了します。URL が開けない環境だけ、下に届いたコード（UUID）を貼り付けて認証してください。",
  "settings.sharedWithHeading": "共有中の相手",
  "settings.noViewersYet": "まだいません。",
  "settings.revoke": "解除",
  "settings.accountHeading": "アカウント",
  "settings.signOut": "ログアウト",
  "settings.msgInviteFail": "招待コードの作成に失敗しました",
  "settings.msgInviteCreated":
    "7日間有効な招待リンクを発行しました。下の「招待用URL」を LINE などに貼るだけで送れます（サイトの説明は不要です）。",
  "settings.msgCopyFail":
    "コピーできませんでした。URL を手で選択してコピーしてください。",
  "settings.msgRevokeFail": "解除に失敗しました",
  "settings.msgRevoked": "解除しました",
  "settings.confirmRevoke": "この相手との共有を解除しますか？",

  "acceptInvite.label": "招待コード",
  "acceptInvite.submit": "招待コードを認証",
  "acceptInvite.loginFirst": "先にログインしてください。",
  "acceptInvite.accepted":
    "共有を受け入れました。パートナーのカレンダーへ移動します。",

  "invite.title": "パートナー招待",
  "invite.working": "共有を設定しています…",
  "invite.redirectLogin": "Google ログインへ移動しています…",
  "invite.badLink": "招待リンクの形式が正しくありません。",
  "invite.usedLinkHelp":
    "すでに使い終わったリンクの可能性があります。パートナーに新しい招待リンクを発行してもらってください。",
  "invite.toSettings": "設定へ",

  "login.tagline": "毎朝の記録を、やさしく。",
  "login.welcome": "ようこそ ♪",
  "login.body":
    "Google でログインすると、体温や生理の記録をクラウドに保存できます。診断や治療を行うアプリではありません。",
  "login.error": "ログインに失敗しました。もう一度お試しください。",
  "login.legalPrefix": "続行すると、",
  "login.privacyLink": "プライバシー",
  "login.legalMiddle": "および",
  "login.termsLink": "利用規約",
  "login.legalSuffix": "に同意したものとみなします。",
  "login.signInGoogle": "Google でログイン",

  "privacy.title": "プライバシーについて",
  "privacy.p1":
    "本アプリ（ぽかぽか体温ノート）は、Google アカウントによるログイン（Supabase Auth）で本人確認を行います。",
  "privacy.p2":
    "保存されるデータの例として、基礎体温・測定時刻（任意）・性行為の有無・メモ（任意）・生理の開始日・終了日、ならびにパートナー共有に関する設定が挙げられます。",
  "privacy.p3":
    "データは Supabase が提供するクラウド上のデータベースに保存されます。認証には Google が関与します。各事業者のプライバシーポリシーもあわせてご確認ください。",
  "privacy.p4":
    "パートナー共有を有効にすると、招待した相手の Google アカウントからあなたの記録を閲覧できる状態になります。共有は設定画面からいつでも解除できます。",
  "privacy.p5":
    "本アプリは医療機器・医療行為を行うものではありません。表示される予測は参考情報であり、診断・治療の代替にはなりません。",
  "privacy.p6":
    "本ページは利用者への一般的な説明であり、法的助言を構成するものではありません。",
  "privacy.toTerms": "利用規約を読む",
  "privacy.toLogin": "ログインへ",

  "terms.title": "利用規約",
  "terms.p1":
    "本規約は、本アプリの利用条件を定めます。ログインおよび利用をもって、規約に同意したものとみなします。",
  "terms.p2":
    "本アプリは健康管理の補助を目的としたものであり、医療機器・医療行為・診断・治療を行うものではありません。体調に不安がある場合は医療機関に相談してください。",
  "terms.p3": "アカウントおよび端末の管理は、利用者ご自身の責任において行ってください。",
  "terms.p4":
    "パートナー共有は閲覧専用です。招待リンクや共有状態は第三者に知られないよう取り扱い、共有の範囲とリスクを理解したうえでご利用ください。",
  "terms.p5":
    "本アプリはベストエフォートで提供されます。利用に関連して生じた損害について、運営者に故意または重過失がある場合を除き、責任を負わないものとします。",
  "terms.p6":
    "必要に応じて本規約を変更することがあります。変更後に利用を継続した場合、変更後の規約に同意したものとみなします。",
  "terms.p7":
    "本規約は日本法に準拠して解釈されるものとし、本アプリに関する紛争については、運営者所在地を管轄する裁判所を第一審の専属的合意管轄とします（個人開発の場合は、実情に合わせて管轄や表現を調整してください）。",
  "terms.toPrivacy": "プライバシーを読む",
  "terms.toLogin": "ログインへ",

  "cycles.title": "生理周期一覧",
  "cycles.intro":
    "カレンダーから入力ポップアップで開始日・終了日を保存すると、ここに一覧で出ます。",
  "cycles.empty": "まだ登録がありません。",
  "cycles.daysSincePrev": "前回開始から {days} 日",
  "cycles.firstRecord": "（最初の記録）",
  "cycles.endMissing": "（終了日未入力）",

  "offline.synced": "オフライン中の入力 {count} 件を反映しました",

  "common.emDash": "—",
} as const;

const enMessages: Record<MessageKey, string> = {
  "meta.title": "Cozy BBT Note",

  "nav.brandWarm": "Cozy ",
  "nav.brandTemp": "BBT",
  "nav.brandNote": " Note",
  "nav.mainMenuAria": "Main menu",
  "nav.calendar": "Calendar",
  "nav.chart": "Chart",
  "nav.cycles": "Cycles",
  "nav.summary": "Summary",
  "nav.settings": "Settings",
  "nav.partnerBanner":
    "View-only: you are viewing your partner’s records (editing is disabled).",
  "nav.partnerViewRecords": "View partner’s records",
  "nav.backToMine": "Back to my records",
  "nav.signedInFallback": "Signed in",
  "nav.langSwitchAria": "Switch display language",

  "calendar.prevMonth": "Prev",
  "calendar.nextMonth": "Next",
  "calendar.hintReadOnly": "View only",
  "calendar.hintEdit":
    "Tap a day to enter data. Temperature, intercourse, notes, and period start/end are saved together with Save.",
  "calendar.ariaPeriod": "Period",
  "calendar.ariaIntercourse": "Intercourse logged",
  "calendar.periodStampTitle": "Period",
  "calendar.intercourseStampTitle": "Intercourse",

  "entry.subtitle": "Entry for this day",
  "entry.close": "Close",
  "entry.loading": "Loading…",
  "entry.tempLabel": "Basal temp (°C)",
  "entry.tempPlaceholder": "e.g. 36.45",
  "entry.timeLabel": "Time (optional)",
  "entry.intercourse": "Had intercourse",
  "entry.periodTitle": "Period (start & end)",
  "entry.periodHelp":
    "Both are applied when you tap Save. Saving with period fields empty removes the period record linked to this day.",
  "entry.periodStart": "Period start",
  "entry.periodEndOptional": "Period end (optional)",
  "entry.memoLabel": "Notes (optional)",
  "entry.save": "Save",
  "entry.saving": "Saving…",
  "entry.msgOwnDataOnly": "You can only save your own records.",
  "entry.msgInvalidTemp": "Please enter temperature as a number.",
  "entry.msgEndBeforeStart": "Period end must be on or after the start date.",
  "entry.msgOfflineQueued":
    "You’re offline. Saved on this device; it will sync when you’re back online.",
  "entry.msgUpsertFail":
    "Could not save (stored on this device). Details: {detail}",
  "entry.msgPeriodPartialFail":
    "Temperature saved, but saving period data failed.",
  "entry.msgSaved": "Saved.",

  "chart.title": "Temperature chart",
  "chart.subtitle":
    "The chart always spans {days} days. Days without data stay empty between points.",
  "chart.range30": "30 days",
  "chart.range60": "60 days",
  "chart.range90": "90 days",
  "chart.rowPeriod": "Period",
  "chart.rowIntercourse": "Intercourse",
  "chart.scrollHint":
    "About 30 days fit per screen width. The Y-axis ticks and row labels stay fixed on the left while the chart scrolls. Y range is 35.5–37.5 °C.",

  "chartSection.pickDateLabel": "Pick a date to enter",
  "chartSection.openEntry": "Open entry for this day",
  "chartSection.loadingChart": "Loading chart…",
  "chartSection.hintNoPoints":
    "No temperature points in this range yet. Use the date field above or tap a dot on the chart.",
  "chartSection.hintChart":
    "Gaps of 1–2 days between readings are connected for readability (interpolated; see tooltip). Gaps of 3+ days break the line. Click a dot to open the entry pop-up.",

  "tempChart.tooltipRecorded": "Temperature (logged)",
  "tempChart.tooltipInterpolated":
    "Interpolated for display (bridges up to 2 missing days)",
  "tempChart.tooltipLabelWithCycle": "{date} · cycle day {n}",

  "prediction.needMore":
    "Log at least two period starts to see estimated next period and ovulation.",
  "prediction.nextNear":
    "Based on your last interval, your next period may be soon or already past. Log a new period start to refresh the estimate.",
  "prediction.avgBased":
    "Reference values from your last {recentLength} cycles (average {avgRounded} days). Not for medical decisions—use as a rough guide only.",

  "summary.title": "Shareable summary",
  "summary.intro":
    "Choose what to show, then print or save as PDF. You can hide items like intercourse before sharing.",
  "summary.toggleTemp": "Temp",
  "summary.toggleIntercourse": "Intercourse",
  "summary.toggleNote": "Notes",
  "summary.togglePrediction": "Prediction",
  "summary.togglePeriods": "Periods",
  "summary.print": "Print / Save PDF",
  "summary.printHintMobile":
    "You can also print from the browser Share menu.",
  "summary.predictionHeading": "Prediction (reference)",
  "summary.predictionNextPeriod": "Next period (estimate)",
  "summary.predictionOvulation": "Ovulation (estimate)",
  "summary.periodHeading": "Period spans",
  "summary.periodEndMissing": "– (end not entered)",
  "summary.tableHeading": "Days with entries (last 90 days)",
  "summary.colDate": "Date",
  "summary.colTemp": "Temp",
  "summary.colIntercourse": "Intercourse",
  "summary.colNote": "Notes",
  "summary.periodTag": "Period",
  "summary.yesIntercourse": "Yes",
  "summary.noRows": "No rows to show.",
  "summary.disclaimer": "This summary is not for diagnosis or treatment.",
  "summary.toggleOn": "ON",
  "summary.toggleOff": "OFF",

  "settings.title": "Settings",
  "settings.shareHeading": "Sharing",
  "settings.shareIntroBefore": "When you allow partner sharing, ",
  "settings.shareIntroStrong1": "your temperature, period estimates, and related entries",
  "settings.shareIntroMid": " can be viewed by the Google account you invite, ",
  "settings.shareIntroStrong2": "view only",
  "settings.shareIntroAfter":
    ". You can revoke access anytime on this page.",
  "settings.inviteHeading": "Invite a partner",
  "settings.inviteHelpBefore": "We’ll create an invite URL. Your partner only needs ",
  "settings.inviteHelpStrong": "that URL",
  "settings.inviteHelpAfter":
    " (after Google sign-in, sharing is enabled automatically).",
  "settings.createInvite": "Create invite link",
  "settings.inviteUrlLabel": "Invite URL (send this)",
  "settings.copyInvite": "Copy invite URL",
  "settings.copied": "Copied!",
  "settings.detailsSummary": "If the link doesn’t work (code only)",
  "settings.detailsBody":
    "Pasting the UUID below into the invite code field in Settings works the same.",
  "settings.partnerReceiveHeading": "For partners (accepting an invite)",
  "settings.partnerReceiveBefore": "Usually you only ",
  "settings.partnerReceiveStrong": "open the invite URL",
  "settings.partnerReceiveAfter":
    " from your partner. If URLs don’t work in your environment, paste the UUID below and verify.",
  "settings.sharedWithHeading": "People you’re sharing with",
  "settings.noViewersYet": "None yet.",
  "settings.revoke": "Revoke",
  "settings.accountHeading": "Account",
  "settings.signOut": "Sign out",
  "settings.msgInviteFail": "Could not create invite code",
  "settings.msgInviteCreated":
    "Invite link issued (valid 7 days). Send the invite URL below via LINE etc.—no extra explanation needed.",
  "settings.msgCopyFail":
    "Could not copy. Please select the URL manually.",
  "settings.msgRevokeFail": "Could not revoke",
  "settings.msgRevoked": "Revoked.",
  "settings.confirmRevoke": "Stop sharing with this person?",

  "acceptInvite.label": "Invite code",
  "acceptInvite.submit": "Verify invite code",
  "acceptInvite.loginFirst": "Please sign in first.",
  "acceptInvite.accepted":
    "Sharing accepted. Opening your partner’s calendar.",

  "invite.title": "Partner invite",
  "invite.working": "Setting up sharing…",
  "invite.redirectLogin": "Redirecting to Google sign-in…",
  "invite.badLink": "This invite link doesn’t look valid.",
  "invite.usedLinkHelp":
    "The link may already be used. Ask your partner for a new invite link.",
  "invite.toSettings": "Go to settings",

  "login.tagline": "A gentle log for every morning.",
  "login.welcome": "Welcome ♪",
  "login.body":
    "Sign in with Google to save temperature and period data in the cloud. This app does not provide diagnosis or treatment.",
  "login.error": "Sign-in failed. Please try again.",
  "login.legalPrefix": "By continuing, you agree to the ",
  "login.privacyLink": "Privacy notice",
  "login.legalMiddle": " and ",
  "login.termsLink": "Terms of use",
  "login.legalSuffix": ".",
  "login.signInGoogle": "Sign in with Google",

  "privacy.title": "Privacy",
  "privacy.p1":
    "This app (Cozy BBT Note) uses Google sign-in (Supabase Auth) to verify your identity.",
  "privacy.p2":
    "Examples of stored data include basal body temperature, optional measurement time, intercourse flag, optional notes, period start/end dates, and partner-sharing settings.",
  "privacy.p3":
    "Data is stored in a cloud database hosted by Supabase. Google is involved in authentication. Please also review each provider’s privacy policy.",
  "privacy.p4":
    "If you enable partner sharing, invited Google accounts can view your records until you revoke access in Settings.",
  "privacy.p5":
    "This app is not a medical device or service. Predictions are for reference only and are not a substitute for diagnosis or treatment.",
  "privacy.p6":
    "This page is a general description for users and is not legal advice.",
  "privacy.toTerms": "Read terms of use",
  "privacy.toLogin": "Back to sign in",

  "terms.title": "Terms of use",
  "terms.p1":
    "These terms govern use of the app. Signing in or using the app means you agree to them.",
  "terms.p2":
    "The app is for wellness support only. It is not a medical device or service and does not diagnose or treat. See a clinician if you have health concerns.",
  "terms.p3": "You are responsible for your account and device security.",
  "terms.p4":
    "Partner sharing is view-only. Keep invite links private and understand who can see your data.",
  "terms.p5":
    "The app is provided as-is. To the extent allowed by law, we are not liable for damages except where required for intentional or gross negligence.",
  "terms.p6":
    "We may change these terms. Continued use after changes means you accept the updated terms.",
  "terms.p7":
    "These terms are governed by the laws of Japan, unless otherwise required. Courts in Japan shall have exclusive jurisdiction over disputes (adjust if you operate elsewhere).",
  "terms.toPrivacy": "Read privacy notice",
  "terms.toLogin": "Back to sign in",

  "cycles.title": "Period cycles",
  "cycles.intro":
    "Period start and end saved from the calendar pop-up appear here.",
  "cycles.empty": "No entries yet.",
  "cycles.daysSincePrev": "{days} days since previous start",
  "cycles.firstRecord": "(First record)",
  "cycles.endMissing": "(End date not entered)",

  "offline.synced": "Synced {count} offline entries",

  "common.emDash": "—",
};

export const dictionaries: Record<Locale, Record<MessageKey, string>> = {
  ja: jaMessages,
  en: enMessages,
};

export function interpolate(
  template: string,
  vars?: Record<string, string | number>,
) {
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (_, k: string) =>
    vars[k] !== undefined ? String(vars[k]) : `{${k}}`,
  );
}
