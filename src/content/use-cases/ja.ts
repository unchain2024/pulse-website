import type { UseCaseLocale } from "./types";

const needsApproval = { label: "承認待ち", tone: "warn" } as const;
const review = { label: "確認", tone: "solid" } as const;

export const ja: UseCaseLocale = {
  categories: {
    sales: { name: "営業・カスタマーサクセス", moreTitle: "営業チームでのその他の活用例" },
    product: { name: "商品企画・研究開発・設計", moreTitle: "開発チームでのその他の活用例" },
    manufacturing: { name: "製造・品質保証・調達", moreTitle: "製造・品質チームでのその他の活用例" },
    leadership: { name: "経営・部門責任者・プロジェクト推進", moreTitle: "経営・マネジメントでのその他の活用例" },
  },

  pages: {
    /* ================= 営業・カスタマーサクセス ================= */

    "sales-follow-up": {
      title: "商談後、すぐに次の行動へ移れる",
      lead: "合意事項と宿題をもとに、返信メール、CRMの更新、担当者のタスクを提案します。確認してから実行できます。",
      chat: {
        question: "今日の打ち合わせで、青葉に約束したことは？",
        source: "本日のトライアル確認から",
        answerTitle: "確認待ちのフォローアップが3件あります。",
        answerBody: "佐藤 健さんから、金曜日までにトライアルの提案書がほしいと依頼がありました。商談ステージとキックオフ日の更新も必要です。",
        chips: ["青葉 · 本日 10:20", "CRM · 青葉"],
        calloutLabel: "準備ができています",
        callout: "下書きを確認して、まとめて承認しましょう。",
      },
      scenario: {
        title: "青葉とのトライアル確認のあと、何をすべき？",
        subtitle: "佐藤 健さんは10月から10名でのトライアルを希望しています。鈴木は金曜日までに提案書を送る必要があり、商談情報はすでに古くなっています。",
        steps: [
          {
            title: "合意事項を確認する",
            body: "Neuronが会議から決定事項、未解決の論点、担当者を抜き出すので、記憶をたどってまとめ直す必要はありません。",
            outcome: "全員が同じ次のアクションを共有して会議を終えられます。",
            panel: {
              type: "brief",
              title: "青葉 · トライアル確認",
              sparkle: true,
              meta: "本日 10:20",
              rows: [
                { label: "合意事項", text: "North Starで、10名のトライアルを10月に開始。" },
                { label: "先方の宿題", text: "佐藤 健さんが水曜日までに参加者10名を確定。" },
                { label: "当社の宿題", text: "鈴木が金曜日までにトライアルの提案書を送付。" },
                { label: "未解決", text: "予算には田中 誠さんの承認が必要。", tone: "warn" },
              ],
            },
          },
          {
            title: "提案されたアクションを確認する",
            body: "Neuronがメール、CRMの更新、タスクを下書きします。どれも承認するまで実行されません。",
            outcome: "確認するまで、送信も更新もされません。",
            panel: {
              type: "checklist",
              title: "提案されたアクション",
              sparkle: true,
              badge: needsApproval,
              items: [
                {
                  text: "トライアルの提案書を送付",
                  owner: { name: "鈴木", avatar: "suzuki" },
                  detail: "期限：金曜日",
                  tag: { label: "メール", tone: "ok" },
                },
                {
                  text: "商談ステージを「提案」に更新",
                  owner: { name: "鈴木", avatar: "suzuki" },
                  detail: "Salesforce",
                  tag: { label: "CRM", tone: "ok" },
                },
                {
                  text: "佐藤 健さんとのキックオフを設定",
                  owner: { name: "鈴木", avatar: "suzuki" },
                  detail: "10月上旬",
                  tag: review,
                  primary: true,
                },
              ],
            },
          },
          {
            title: "フォローアップを送る",
            body: "必要に応じて下書きを編集し、会話の記憶が新しいうちに、自分のメールアドレスから送信できます。",
            outcome: "佐藤 健さんは当日の午後に、分かりやすいまとめを受け取れます。",
            panel: {
              type: "email",
              title: "フォローアップメール",
              badge: needsApproval,
              toLabel: "宛先",
              to: { name: "佐藤 健", org: "青葉株式会社", avatar: "ken-sato" },
              subjectLabel: "件名",
              subject: "North Starトライアルの今後の進め方",
              greeting: "佐藤様",
              body: "本日はありがとうございました。お打ち合わせのとおり、10月から10名でトライアルを開始いたします。提案書は金曜日までにお送りしますので、参加者の方々を水曜日までにお知らせいただけますでしょうか。",
            },
          },
        ],
      },
    },

    "sales-past-wins": {
      title: "受注に近づく次の一手が分かる",
      lead: "似た案件で何がうまくいったのか、どこでつまずいたのか、提案でどの懸念に答えるべきかをNeuronに聞けます。",
      chat: {
        question: "似た導入提案では、何が受注の決め手になった？",
        source: "過去の会議4件から",
        answerTitle: "4件中3件が、パイロットを経て受注。",
        answerBody: "評価の高かった提案では、パイロットで何を測るのか、全社導入を誰が承認するのかを明確にしていました。",
        chips: ["北見 · 4月12日", "ハルモ · 6月4日"],
        calloutLabel: "提案書に盛り込むこと",
        callout: "トライアルを広げる前に、成功の基準を決める。",
      },
      scenario: {
        title: "青葉は、300名全員で一斉に導入すべき？",
        subtitle: "青葉は10月からの開始を希望しています。金曜日の提案レビューまでに、導入計画を固める必要があります。",
        steps: [
          {
            title: "過去の導入事例を比べる",
            body: "同じ規模の企業では、どの進め方がうまくいったのか。Neuronは過去の会議から結果を集め、それぞれの出典にリンクします。",
            outcome: "小さなパイロットが、全社導入への支持につながったことを示せます。",
            panel: {
              type: "table",
              title: "似た導入事例",
              sparkle: true,
              meta: "3件",
              columns: ["企業", "経緯", "出典"],
              rows: [
                {
                  name: "物流",
                  sub: "従業員280名",
                  text: "営業がパイロットの結果を共有し、3か月以内に全チームが参加。",
                  source: "4月12日",
                },
                {
                  name: "製造",
                  sub: "従業員350名",
                  text: "拡大の前に、経理部門が会計システムとの連携を検証。",
                  source: "6月4日",
                },
                {
                  name: "小売",
                  sub: "従業員300名",
                  text: "最初の店舗で始めた後、スタッフ向けの追加研修が必要に。",
                  source: "9月3日",
                },
              ],
            },
          },
          {
            title: "何が変わったかを確認する",
            body: "青葉は、全員での一斉開始を希望するようになりました。新しい範囲に合意する前に、当初の決定を振り返りましょう。",
            outcome: "見積もりを出し直す前に、追加の費用と期間を伝えられます。",
            panel: {
              type: "timeline",
              title: "青葉 / 導入範囲",
              badge: { label: "変更依頼", tone: "warn" },
              items: [
                { date: "9月2日", title: "当初の依頼", body: "青葉が10月の全社導入を依頼。" },
                {
                  date: "9月9日",
                  title: "パイロットで合意",
                  body: "まず10名で開始。全社導入には600万円と2か月の追加が必要。",
                },
                {
                  date: "9月16日",
                  title: "新しい依頼",
                  body: "佐藤 健さんから、300名全員で同時に始められないかと相談。",
                  highlight: true,
                },
              ],
            },
          },
          {
            title: "フォローアップを準備する",
            body: "お客様の依頼と以前の合意をもとに、Neuronが返信を下書きします。送る前に表現を確認しましょう。",
            outcome: "次の担当者にも、何がまだ承認待ちなのかが明確に残ります。",
            panel: {
              type: "email",
              title: "フォローアップメール",
              badge: needsApproval,
              toLabel: "宛先",
              to: { name: "佐藤 健", org: "青葉株式会社", avatar: "ken-sato" },
              subjectLabel: "件名",
              subject: "10月のパイロットと導入範囲のご提案",
              greeting: "佐藤様",
              body: "10月に10名で開始し、2週間後に結果を確認する進め方が可能です。300名全員で同時に開始する場合は、600万円と2か月の追加が必要になります。金曜日の提案書には、両方の案を記載いたしましょうか。",
            },
          },
        ],
      },
    },

    "sales-churn-signals": {
      title: "解約の兆しに、早く手を打てる",
      lead: "問い合わせや定例会から、果たせていない約束や繰り返し出る不満を拾い、誰が何をすべきかを提案します。",
      chat: {
        question: "北見との取引で、リスクになっていることはある？",
        source: "会議6件と問い合わせ3件から",
        answerTitle: "同じ問題が2つ、繰り返し出ています。",
        answerBody: "8月に約束したSSOの設定がまだ完了しておらず、9月9日には同じエクスポートの不具合が再び報告されています。",
        chips: ["北見 · 9月4日", "サポート · 9月9日"],
        calloutLabel: "次の一手",
        callout: "契約更新の話の前に、状況確認の場を設ける。",
      },
      scenario: {
        title: "北見製作所の利用が、毎月減っているのはなぜ？",
        subtitle: "北見の契約更新は11月です。週ごとの利用は減っていますが、取引全体を見渡せている人はいません。",
        steps: [
          {
            title: "危険信号に気づく",
            body: "Neuronはサポートへの問い合わせ、定例会、メールの内容をつなげ、どの問題が繰り返されているかを示します。",
            outcome: "契約更新の話し合いの何週間も前に、リスクが見えます。",
            panel: {
              type: "timeline",
              title: "顧客の状況 · 北見",
              sparkle: true,
              badge: { label: "要注意", tone: "warn" },
              items: [
                { date: "8月21日", title: "設定を約束", body: "SSOの設定を2週間以内に完了すると合意。" },
                { date: "9月4日", title: "設定がまだ未完了", body: "北見の情報システム部から、SSOの完了時期について再度問い合わせ。" },
                {
                  date: "9月9日",
                  title: "同じ不具合が再発",
                  body: "共有ドライブへのエクスポートが、3度目の失敗。",
                  highlight: true,
                },
              ],
            },
          },
          {
            title: "果たせていない約束を見つける",
            body: "チームが何を約束し、それが実行されたかを確認できます。Neuronはすべての約束を、それが交わされた会議にリンクします。",
            outcome: "お客様に指摘される前に、自分たちで不備に向き合えます。",
            panel: {
              type: "table",
              title: "未完了の約束",
              sparkle: true,
              meta: "2件が期限切れ",
              columns: ["約束", "状況", "出典"],
              rows: [
                { name: "SSOの設定", sub: "サポート", text: "9月4日までと約束。テスト用アカウント待ち。", source: "8月21日" },
                { name: "エクスポートの修正", sub: "開発", text: "回避策は共有済み。恒久対応は未定。", source: "9月9日" },
                { name: "活用研修", sub: "鈴木", text: "7月に提案したが、日程は未定。", source: "7月15日" },
              ],
            },
          },
          {
            title: "誰が何をするかを決める",
            body: "Neuronは次の一手ごとに担当者と期日を提案するので、契約更新の話し合いの前にチームで動けます。",
            outcome: "北見には、一人の担当者から明確な計画が届きます。",
            panel: {
              type: "checklist",
              title: "提案されたアクション",
              sparkle: true,
              badge: needsApproval,
              items: [
                {
                  text: "SSOのテスト用アカウントを用意",
                  owner: { name: "森", avatar: "woman-1" },
                  detail: "サポート",
                  tag: { label: "9月18日", tone: "warn" },
                },
                {
                  text: "エクスポートの修正日程を確定",
                  owner: { name: "石井", avatar: "man-2" },
                  detail: "開発",
                  tag: { label: "9月20日", tone: "warn" },
                },
                {
                  text: "北見との状況確認の場を設定",
                  owner: { name: "鈴木", avatar: "suzuki" },
                  detail: "担当営業",
                  tag: { label: "今日", tone: "solid" },
                  primary: true,
                },
              ],
            },
          },
        ],
      },
    },

    "sales-cross-team-opportunities": {
      title: "一つの商談から、他部署の商機が見つかる",
      lead: "仲介の商談で「移転を検討している」と出たら、内装やWebのチームへの共有を提案します。営業が内容を確認してから知らせます。",
      chat: {
        question: "今週の商談で、他のチームに関係する話はあった？",
        source: "営業の会議12件から",
        answerTitle: "オフィス移転の話が1件ありました。",
        answerBody: "ハルモ化学が10月に東京オフィスの移転を予定しています。内装やWebのチームが力になれるかもしれません。",
        chips: ["ハルモ · 9月10日", "仲介チーム"],
        calloutLabel: "共有する前に",
        callout: "何を共有してよいか、営業担当が確認します。",
      },
      scenario: {
        title: "ハルモ化学がオフィスを移転。ほかに誰が知っておくべき？",
        subtitle: "仲介の商談で、ハルモから10月に移転するという話が出ました。内装チームとWebチームは、まだこのことを知りません。",
        steps: [
          {
            title: "兆しを捉える",
            body: "お客様が他のチームに関係する計画に触れると、Neuronが気づき、その発言と出典をそのまま残します。",
            outcome: "商機が、一つのチームのメモに埋もれたままになりません。",
            panel: {
              type: "tree",
              title: "オフィス移転",
              sparkle: true,
              root: {
                text: "「10月に移転します」",
                detail: "ハルモ · 仲介の商談（9月10日）",
                tag: { label: "商談", tone: "warn" },
              },
              children: [
                { text: "フロア図面を共有", detail: "新オフィスは約2割広い", tag: { label: "内装", tone: "ok" } },
                {
                  text: "Webサイトの住所を更新",
                  detail: "移転日：10月14日",
                  tag: { label: "Webチーム", tone: "solid" },
                  primary: true,
                },
              ],
            },
          },
          {
            title: "共有する前に確認する",
            body: "Neuronが共有を提案した内容を営業担当が確認し、お客様が内密に話したことは共有しません。",
            outcome: "他のチームに届くのは、営業担当が承認した内容だけです。",
            panel: {
              type: "checklist",
              title: "他チームへの共有",
              badge: needsApproval,
              items: [
                { text: "移転日と新しいフロア面積", detail: "内装チームへ", tag: { label: "共有", tone: "ok" } },
                { text: "新オフィスの住所", detail: "Webチームへ", tag: { label: "共有", tone: "ok" } },
                { text: "商談で話した予算", detail: "営業内にとどめる", tag: { label: "共有しない", tone: "neutral" } },
              ],
            },
          },
          {
            title: "背景ごと引き継ぐ",
            body: "各チームには、お客様、時期、窓口をまとめた短いメモが届くので、最初の連絡から把握済みの内容を踏まえて話せます。",
            outcome: "ハルモには、3件の飛び込み営業ではなく、まとまった一つの提案が届きます。",
            panel: {
              type: "email",
              title: "内装チームへのメモ",
              badge: needsApproval,
              toLabel: "宛先",
              to: { name: "伊藤", org: "内装チーム", avatar: "woman-2" },
              subjectLabel: "件名",
              subject: "ハルモ化学 10月のオフィス移転について",
              greeting: "伊藤さん",
              body: "ハルモ化学が10月に東京オフィスを移転する予定で、フロア面積は約2割広くなる見込みです。担当は営業の鈴木で、今週中にご紹介できます。",
            },
          },
        ],
      },
    },

    /* ================= 商品企画・研究開発・設計 ================= */

    "product-customer-feedback": {
      title: "現場の声から、次の商品の種が見つかる",
      lead: "営業やサポートに別々に届いた要望をまとめ、複数の顧客に共通する困りごととして開発に知らせます。",
      chat: {
        question: "今四半期、お客様からの要望で一番多いのは？",
        source: "会議と問い合わせ38件から",
        answerTitle: "一括エクスポートの要望が8社から。",
        answerBody: "営業は更新の商談で、サポートは問い合わせで聞いていましたが、一つの要望としては記録されていませんでした。",
        chips: ["営業 · 会議5件", "サポート · 問い合わせ3件"],
        calloutLabel: "ロードマップの検討に向けて",
        callout: "8社の名前と、実際の声を持っていきましょう。",
      },
      scenario: {
        title: "次の商品計画に入れるべき要望はどれ？",
        subtitle: "来四半期の開発枠は、残り一つです。要望は営業、サポート、カスタマーサクセスに別々に届き、各チームがそれぞれの要望を推しています。",
        steps: [
          {
            title: "チームをまたいで要望を見る",
            body: "Neuronは、お客様の言い方が違っても同じ困りごとを指す要望をまとめ、何社から挙がったかを数えます。",
            outcome: "最後に発言した人の意見ではなく、数字で判断できます。",
            panel: {
              type: "bars",
              title: "チームをまたいだ要望",
              sparkle: true,
              meta: "今四半期",
              items: [
                { label: "一括エクスポート", value: "8社", percent: 100, detail: "営業 5 · サポート 3", highlight: true },
                { label: "検索条件の保存", value: "5社", percent: 62, detail: "サポート 4 · カスタマーサクセス 1" },
                { label: "独自ラベル", value: "3社", percent: 38, detail: "営業 2 · カスタマーサクセス 1" },
              ],
            },
          },
          {
            title: "お客様の実際の声を読む",
            body: "要望ごとに元の発言を開き、お客様が挙げた機能だけでなく、解決したい困りごとを確かめられます。",
            outcome: "本当のニーズに沿って仕様を書けます。",
            panel: {
              type: "table",
              title: "一括エクスポート · お客様の声",
              sparkle: true,
              meta: "8社",
              columns: ["顧客", "発言", "出典"],
              rows: [
                {
                  name: "青葉株式会社",
                  sub: "営業",
                  text: "「毎週金曜に、議事録を手作業でCRMに写しています」",
                  source: "8月28日",
                },
                {
                  name: "北見製作所",
                  sub: "サポート",
                  text: "「監査のため、昨年分の議事録を一つのファイルにまとめたい」",
                  source: "9月3日",
                },
                {
                  name: "ハルモ化学",
                  sub: "カスタマーサクセス",
                  text: "「管理職が共有できる、月次のまとめがほしい」",
                  source: "9月12日",
                },
              ],
            },
          },
          {
            title: "開発チームに伝える",
            body: "Neuronが共通の困りごと、該当する顧客、根拠へのリンクをまとめた短い資料を下書きします。開発に送る前に確認できます。",
            outcome: "開発は要望リストではなく、根拠から検討を始められます。",
            panel: {
              type: "brief",
              title: "概要 · 一括エクスポート",
              sparkle: true,
              badge: needsApproval,
              rows: [
                { label: "困りごと", text: "CRMの更新、監査、報告のために、議事録をNeuronの外で使いたい。" },
                { label: "対象顧客", text: "青葉、北見、ハルモを含む8社。" },
                { label: "影響", text: "今四半期の契約更新2件で言及あり。" },
                { label: "次の一手", text: "仕様を書く前に、3社にヒアリングする。", tone: "ok" },
              ],
            },
          },
        ],
      },
    },

    "product-next-experiment": {
      title: "次に試す条件を、絞り込める",
      lead: "過去の試作の結果と見送り理由を示し、次に確かめる条件を提案します。",
      chat: {
        question: "塗膜のひび割れについて、これまで何を試した？",
        source: "研究開発レビュー7件から",
        answerTitle: "3つの条件を試し、有望なのは1つ。",
        answerBody: "厚塗りは−10°Cでひび割れ、短時間の硬化は黄変しました。60°Cでゆっくり硬化させる条件は良好でしたが、試したのは旧樹脂だけです。",
        chips: ["試作レビュー · 7月8日", "研究開発定例 · 8月19日"],
        calloutLabel: "次に試す条件",
        callout: "最終樹脂で、60°C硬化をもう一度試す。",
      },
      scenario: {
        title: "塗装チームは、次に何を試すべき？",
        subtitle: "試作Cは、低温試験の後にひび割れが出ています。設計凍結までに使える試験時間は、あと2週間です。",
        steps: [
          {
            title: "試したことを振り返る",
            body: "Neuronは過去の試作レビューから結果を集め、条件ごとに結果と出典を示します。",
            outcome: "すでに失敗した試験を繰り返して、試験時間を無駄にしません。",
            panel: {
              type: "table",
              title: "過去の試作",
              sparkle: true,
              meta: "3条件",
              columns: ["条件", "結果", "出典"],
              rows: [
                { name: "厚塗り", sub: "80 µm", text: "20サイクル後、−10°Cでひび割れ。", source: "6月12日" },
                { name: "短時間硬化", sub: "90°C・20分", text: "低温試験は合格したが、表面が黄変。", source: "7月8日" },
                { name: "低温硬化", sub: "60°C・60分", text: "ひび割れなし。ただし旧樹脂でのみ試験。", source: "8月19日" },
              ],
            },
          },
          {
            title: "見送った理由を確認する",
            body: "見送った案には、会議で記録された理由が残っているので、その理由が今も当てはまるかを判断できます。",
            outcome: "見送った理由がなくなれば、その案をもう一度検討できます。",
            panel: {
              type: "timeline",
              title: "試作C / 判断の経緯",
              badge: { label: "見送り2件", tone: "neutral" },
              items: [
                { date: "6月12日", title: "厚塗りを見送り", body: "低温槽でひび割れが悪化。" },
                { date: "7月8日", title: "短時間硬化を保留", body: "黄変が外観検査で不合格。" },
                {
                  date: "8月19日",
                  title: "低温硬化を再検討",
                  body: "ラインには時間がかかりすぎたが、新しい炉でその制約がなくなる。",
                  highlight: true,
                },
              ],
            },
          },
          {
            title: "次の試験を計画する",
            body: "Neuronは次に確かめる条件と担当者を提案します。試験に回す前に計画を調整できます。",
            outcome: "一度の会議で、チームの試験計画がまとまります。",
            panel: {
              type: "checklist",
              title: "次の試験計画",
              sparkle: true,
              badge: needsApproval,
              items: [
                {
                  text: "−20°Cで低温サイクルを50回",
                  owner: { name: "小林", avatar: "woman-1" },
                  detail: "第2ラボ",
                  tag: { label: "9月24日", tone: "neutral" },
                },
                {
                  text: "新しい炉でのライン時間を確認",
                  owner: { name: "石井", avatar: "man-2" },
                  detail: "生産技術",
                  tag: { label: "9月26日", tone: "neutral" },
                },
                {
                  text: "最終樹脂で60°C硬化を再試験",
                  owner: { name: "山田", avatar: "man-1" },
                  detail: "第1ラボ",
                  tag: review,
                  primary: true,
                },
              ],
            },
          },
        ],
      },
    },

    "product-spec-conflicts": {
      title: "手戻りになる前に、食い違いに気づける",
      lead: "新しい仕様が過去の決定や顧客との約束とずれていれば、根拠と一緒に知らせます。",
      chat: {
        question: "新しい筐体の設計は、合意した内容と合っている？",
        source: "設計レビュー5件から",
        answerTitle: "防水性能が変わっています。",
        answerBody: "6月に北見へIP67を約束しましたが、最新の設計ではコスト目標のためにIP54に下がっています。",
        chips: ["北見 · 6月18日", "設計レビュー · 9月5日"],
        calloutLabel: "設計凍結の前に",
        callout: "北見と防水等級を確認しましょう。",
      },
      scenario: {
        title: "新しい筐体は、北見との約束を守れている？",
        subtitle: "設計チームはコスト目標を達成するため、安価なシール材に切り替えました。設計凍結は来週の木曜日です。",
        steps: [
          {
            title: "仕様を過去の決定と照らし合わせる",
            body: "Neuronは新しい仕様を、これまでの決定やお客様との約束と照らし合わせ、違いをすべて挙げます。",
            outcome: "金型を発注した後ではなく、レビューの段階で食い違いが分かります。",
            panel: {
              type: "table",
              title: "仕様レビュー · 筐体",
              sparkle: true,
              meta: "食い違い1件",
              columns: ["項目", "変更点", "出典"],
              rows: [
                { name: "防水性能", sub: "食い違い", text: "北見とはIP67で合意。最新の設計はIP54。", source: "6月18日" },
                { name: "シール材", sub: "変更", text: "コスト削減のため、シリコーンをEPDMに変更。", source: "9月5日" },
                { name: "使用温度範囲", sub: "変更なし", text: "合意どおり−20°C〜60°C。", source: "6月18日" },
              ],
            },
          },
          {
            title: "根拠を確かめる",
            body: "対応を決める前に、約束が交わされた会議を開き、誰がどんな背景で発言したのかを確認できます。",
            outcome: "全員が同じ記録をもとに議論できます。",
            panel: {
              type: "timeline",
              title: "北見 / 防水性能",
              badge: { label: "食い違い", tone: "warn" },
              items: [
                { date: "6月18日", title: "IP67で合意", body: "北見では毎日設備を洗浄するため、IP67が必要。" },
                { date: "7月30日", title: "コスト目標を設定", body: "筐体のコストを8%下げる必要がある。" },
                { date: "9月5日", title: "シール材を変更", body: "新しいEPDMシールはIP54相当。", highlight: true },
              ],
            },
          },
          {
            title: "手戻りの前に解決する",
            body: "Neuronは誰の判断が必要かを示し、決めるべき論点を挙げるので、設計凍結の前に食い違いを解消できます。",
            outcome: "サンプル出荷後に、想定外の設計変更をせずに済みます。",
            panel: {
              type: "checklist",
              title: "解決すべきこと",
              sparkle: true,
              badge: needsApproval,
              items: [
                {
                  text: "IP54で問題ないか北見に確認",
                  owner: { name: "鈴木", avatar: "suzuki" },
                  detail: "営業",
                  tag: { label: "9月12日", tone: "neutral" },
                },
                {
                  text: "IP67対応シールのコストを見積もる",
                  owner: { name: "山田", avatar: "man-1" },
                  detail: "設計",
                  tag: { label: "9月13日", tone: "neutral" },
                },
                {
                  text: "木曜日のレビューでシール材を決定",
                  owner: { name: "近藤", avatar: "man-3" },
                  detail: "製品責任者",
                  tag: review,
                  primary: true,
                },
              ],
            },
          },
        ],
      },
    },

    "product-cross-team-knowledge": {
      title: "他チームの知見で、開発の壁を越えられる",
      lead: "部品の熱変形で開発が止まったとき、別の製品チームが過去に試した材料と結果を示し、相談先と次に試す条件を提案します。",
      chat: {
        question: "樹脂部品の熱変形を解決した人は、社内にいる？",
        source: "別の製品チームの会議から",
        answerTitle: "昨年、チームBが似た反りを解決しています。",
        answerBody: "モーターカバーで3種類の樹脂を試し、ガラス繊維入りPBTが80°Cでも形状を保ちました。",
        chips: ["チームB · 3月14日", "材料レビュー · 4月2日"],
        calloutLabel: "相談先",
        callout: "チームBで試験を担当したのは川島さんです。",
      },
      scenario: {
        title: "新しいブラケットが、80°Cで反るのはなぜ？",
        subtitle: "ブラケットが耐熱試験で変形し、チームは打つ手がなくなっています。別の製品チームが昨年、同じ問題に直面していました。",
        steps: [
          {
            title: "似た問題を探す",
            body: "Neuronは製品チームをまたいで会議を検索し、表現が違っていても同じ症状を見つけます。",
            outcome: "普段は相談しないチームからも学べます。",
            panel: {
              type: "timeline",
              title: "熱変形 / チームB",
              sparkle: true,
              items: [
                { date: "3月14日", title: "樹脂Aを試験", body: "モーターカバーが80°Cで1.2 mm反った。" },
                { date: "3月28日", title: "樹脂Bを試験", body: "形状は保ったが、低温で割れた。" },
                { date: "4月2日", title: "ガラス繊維入りPBTに決定", body: "80°Cで形状を保ち、落下試験にも合格。" },
              ],
            },
          },
          {
            title: "材料を比べる",
            body: "どの材料を試し、それぞれどうだったのか、最終的になぜその材料を選んだのかが分かります。",
            outcome: "ゼロからではなく、最も良かった結果から始められます。",
            panel: {
              type: "table",
              title: "試した材料",
              sparkle: true,
              meta: "3種類",
              columns: ["材料", "結果", "出典"],
              rows: [
                { name: "樹脂A", sub: "チームB", text: "80°Cで1.2 mm反った。", source: "3月14日" },
                { name: "樹脂B", sub: "チームB", text: "形状は保ったが、−10°Cで割れた。", source: "3月28日" },
                { name: "ガラス繊維入りPBT", sub: "チームB", text: "80°Cで形状を保持。コストは6%増。", source: "4月2日" },
              ],
            },
          },
          {
            title: "適任者に相談する",
            body: "Neuronは相談相手を提案し、試験条件を添えた短いメッセージを下書きするので、最初から具体的な話ができます。",
            outcome: "何週間も待たず、数日で答えが得られます。",
            panel: {
              type: "email",
              title: "川島さんへのメッセージ",
              badge: needsApproval,
              toLabel: "宛先",
              to: { name: "川島", org: "チームB", avatar: "man-4" },
              subjectLabel: "件名",
              subject: "80°Cでのブラケットの反りについて",
              greeting: "川島さん",
              body: "新しいブラケットが80°Cで反ってしまい、以前のモーターカバーとよく似た状況です。PBTの試験について、今週20分ほどお話を伺えないでしょうか。同じ試験を私たちの部品でも行いたいと考えています。",
            },
          },
        ],
      },
    },

    /* ================= 製造・品質保証・調達 ================= */

    "manufacturing-defect-triage": {
      title: "不具合で、最初に調べる項目が分かる",
      lead: "過去の似た症状から、効いた対策と効かなかった対策を示し、確認の順番を提案します。",
      chat: {
        question: "ロット2412-Bのようなショートショットは、以前にもあった？",
        source: "品質レビュー5件から",
        answerTitle: "春以降、似た事例が3件あります。",
        answerBody: "2件は2号ラインの金型温度、1件は吸湿した樹脂ロットが原因でした。センサーの再校正では一度も改善していません。",
        chips: ["品質レビュー · 8月21日", "サプライヤー打合せ · 9月30日"],
        calloutLabel: "最初に確認",
        callout: "2号ラインの金型温度。",
      },
      scenario: {
        title: "ロット2412-Bの調査は、どこから始めるべき？",
        subtitle: "今朝、2号ラインでショートショットが発生しました。班長は15時の品質レビューまでに対応方針をまとめる必要があります。",
        steps: [
          {
            title: "似た事例を見る",
            body: "Neuronは同じ症状の過去の不具合を探し、原因とそれぞれのレビューへのリンクを示します。",
            outcome: "勘ではなく、経験から調査を始められます。",
            panel: {
              type: "table",
              title: "似た不具合",
              sparkle: true,
              meta: "3件",
              columns: ["事例", "判明した原因", "出典"],
              rows: [
                { name: "ロット2306-A", sub: "2号ライン", text: "金型温度が設定より8°C低かった。", source: "4月11日" },
                { name: "ロット2309-C", sub: "2号ライン", text: "同じ原因。ヒーターの修理で解消。", source: "8月21日" },
                { name: "ロット2310-B", sub: "3号ライン", text: "保管中に樹脂が吸湿していた。", source: "9月30日" },
              ],
            },
          },
          {
            title: "効いた対策と、効かなかった対策を知る",
            body: "過去にどの対策で解決し、どれが時間の無駄だったかが分かるので、行き止まりを避けられます。",
            outcome: "原因を突き止められなかった確認は省けます。",
            panel: {
              type: "checklist",
              title: "過去の対策",
              sparkle: true,
              items: [
                { text: "金型ヒーターを修理", detail: "3件中2件で解決", tag: { label: "効果あり", tone: "ok" } },
                { text: "樹脂を4時間乾燥", detail: "1件で解決", tag: { label: "効果あり", tone: "ok" } },
                { text: "2号ラインのセンサーを再校正", detail: "2件とも効果なし", tag: { label: "効果なし", tone: "warn" } },
              ],
            },
          },
          {
            title: "確認の順番に沿って進める",
            body: "Neuronが確認の順番を提案し、レビュー用の概要を下書きします。作業を始める前に、チームで確認できます。",
            outcome: "15時のレビューを、対応方針がある状態で始められます。",
            panel: {
              type: "brief",
              title: "概要 · ロット2412-B 不具合レビュー",
              meta: "今日 15:00",
              rows: [
                { label: "最初に確認", text: "2号ラインの金型温度", tone: "ok" },
                { label: "次に確認", text: "現在の樹脂ロットの水分" },
                { label: "今回は省略", text: "センサーの校正（過去に効果なし）" },
                { label: "担当", text: "2号ライン班長" },
              ],
            },
          },
        ],
      },
    },

    "manufacturing-change-impact": {
      title: "一つの変更が及ぼす影響を、先に把握できる",
      lead: "材料や仕入先が変わるとき、影響しそうな製品、検査項目、連絡すべき顧客を洗い出します。",
      chat: {
        question: "樹脂Bに切り替えると、何に影響する？",
        source: "仕様書、契約書、会議9件から",
        answerTitle: "2つの製品群と、2社のお客様です。",
        answerBody: "樹脂AはHXハウジングのQS-14仕様に明記されており、北見とハルモは書面で承認しています。",
        chips: ["サプライヤーレビュー · 12月3日", "QS-14仕様"],
        calloutLabel: "切り替える前に",
        callout: "北見とハルモに連絡し、試作ロットを計画する。",
      },
      scenario: {
        title: "樹脂Aから樹脂Bに切り替えると、何が変わる？",
        subtitle: "調達部門が、1月から使える安価な樹脂の仕入先を見つけました。契約の前に、品質保証と営業は切り替えの影響を把握する必要があります。",
        steps: [
          {
            title: "変更が及ぶ範囲を見る",
            body: "Neuronは材料から、それを使う製品、仕様、プロジェクトへのつながりをたどります。",
            outcome: "切り替えた後で、影響に気づくことがなくなります。",
            panel: {
              type: "tree",
              title: "仕入先の変更",
              sparkle: true,
              root: { text: "樹脂A → 樹脂B", detail: "1月から", tag: { label: "確認中", tone: "warn" } },
              children: [
                { text: "HX-200・HX-300ハウジング", detail: "2つの製品群", tag: { label: "製品", tone: "ok" } },
                { text: "QS-14 樹脂仕様", detail: "樹脂Aを指定", tag: { label: "仕様", tone: "ok" } },
                {
                  text: "2号ライン試作",
                  detail: "試作ロットが必要",
                  tag: { label: "プロジェクト", tone: "solid" },
                  primary: true,
                },
              ],
            },
          },
          {
            title: "検査項目を洗い出す",
            body: "Neuronは仕様書や過去の品質レビューをもとに、材料に左右される試験と、それぞれが重要な理由を示します。",
            outcome: "品質保証は、初回納品の前に試作ロットを計画できます。",
            panel: {
              type: "table",
              title: "検査項目",
              sparkle: true,
              meta: "再試験3件",
              columns: ["項目", "重要な理由", "出典"],
              rows: [
                { name: "引張強度", sub: "HX-200", text: "北見の図面で45 MPa以上が必要。", source: "6月18日" },
                { name: "色合わせ", sub: "HX-300", text: "昨年、ハルモが色違いでロットを不合格に。", source: "3月2日" },
                { name: "耐熱性", sub: "全製品", text: "QS-14で120°C・500時間が必要。", source: "12月3日" },
              ],
            },
          },
          {
            title: "連絡すべき顧客に知らせる",
            body: "Neuronは、契約や承認の中でその材料に触れている顧客を見つけ、誰が連絡すべきかを提案します。",
            outcome: "お客様は検査での不合格ではなく、担当者からの連絡で変更を知ることができます。",
            panel: {
              type: "checklist",
              title: "連絡が必要な顧客",
              sparkle: true,
              badge: needsApproval,
              items: [
                {
                  text: "北見製作所",
                  owner: { name: "鈴木", avatar: "suzuki" },
                  detail: "樹脂Aを書面で承認",
                  tag: { label: "連絡", tone: "ok" },
                },
                {
                  text: "ハルモ化学",
                  owner: { name: "森", avatar: "woman-1" },
                  detail: "90日前の通知が必要",
                  tag: { label: "連絡", tone: "ok" },
                },
                { text: "青葉株式会社", detail: "HXハウジングは不使用", tag: { label: "対応不要", tone: "neutral" } },
              ],
            },
          },
        ],
      },
    },

    "manufacturing-veteran-knowledge": {
      title: "熟練者の判断を、次の担当者が使える",
      lead: "「この音がしたら先に軸受を見る」といった現場の会話を残し、似た状況で提示します。",
      chat: {
        question: "4号プレスからガタガタ音がする。何を確認すればいい？",
        source: "引き継ぎ6件から",
        answerTitle: "まず主軸受を確認してください。",
        answerBody: "林さんは3回の引き継ぎで、この音はたいていモーターの故障ではなく、軸受のグリス切れだと話しています。",
        chips: ["2号ライン引き継ぎ · 8月21日", "保全 · 9月2日"],
        calloutLabel: "経験から",
        callout: "保全を呼ぶ前に、軸受にグリスを差す。",
      },
      scenario: {
        title: "新人が4号プレスの異音に気づいた。どうする？",
        subtitle: "4号プレスを一番よく知る林さんは、春に退職しました。夜勤には新しいオペレーターしかおらず、相談できる人がいません。",
        steps: [
          {
            title: "現場の助言を残す",
            body: "Neuronは引き継ぎや保全レビューで出た実践的なコツを、誰がいつ話したかと一緒に残します。",
            outcome: "人が異動しても、ノウハウは残ります。",
            panel: {
              type: "timeline",
              title: "2号ライン · 引き継ぎ",
              sparkle: true,
              items: [
                { date: "3月3日", title: "起動時の異音", body: "「ガタガタ鳴ったら、まず軸受を見る」林" },
                { date: "6月9日", title: "圧力の低下", body: "「バルブを触る前に、フィルターを掃除する」林" },
                { date: "8月21日", title: "再び異音", body: "軸受へのグリス補給で、10分で解消。" },
              ],
            },
          },
          {
            title: "必要なときに引き出す",
            body: "似た問題が起きると、Neuronは当てはまる助言を分かりやすい言葉で、オペレーターが質問したその場で示します。",
            outcome: "新人でも、日勤を待たずに対処できます。",
            panel: {
              type: "checklist",
              title: "4号プレス · 異音",
              sparkle: true,
              meta: "確認の提案",
              items: [
                {
                  text: "主軸受のグリスを確認",
                  detail: "4回中3回はこれで解消",
                  tag: { label: "最初に確認", tone: "solid" },
                  primary: true,
                },
                { text: "安全カバーのボルトの緩みを確認", detail: "1回はこれで解消", tag: { label: "次に", tone: "ok" } },
                { text: "保全に連絡", detail: "どちらでも解消しない場合", tag: { label: "最後に", tone: "neutral" } },
              ],
            },
          },
          {
            title: "うまくいった方法を共有する",
            body: "結果を引き継ぎに記録すると、Neuronがチームの知識に加えるので、次の勤務の人にも伝わります。",
            outcome: "対処を重ねるほど、助言の確かさが増していきます。",
            panel: {
              type: "brief",
              title: "引き継ぎメモ",
              badge: { label: "2号ラインに共有済み", tone: "ok" },
              rows: [
                { label: "事象", text: "02:10、4号プレスで異音" },
                { label: "解決策", text: "林さんの助言どおり、主軸受にグリスを補給", tone: "ok" },
                { label: "停止時間", text: "12分" },
                { label: "共有先", text: "日勤、2号ラインの保全担当" },
              ],
            },
          },
        ],
      },
    },

    "manufacturing-quality-to-customer": {
      title: "品質の問題を、顧客対応までつなげられる",
      lead: "品質保証が不具合を見つけたら、関係する営業とカスタマーサクセスに知らせ、連絡すべき顧客と説明内容を提案します。",
      chat: {
        question: "バッチ2412-Bの部品は、どのお客様に出荷された？",
        source: "出荷記録と会議4件から",
        answerTitle: "2社に、計3回出荷しています。",
        answerBody: "北見には12月上旬に2回出荷しました。ハルモには1回出荷しており、来週はラインの監査があります。",
        chips: ["品質レビュー · 12月9日", "出荷 · 12月5日"],
        calloutLabel: "最初に連絡",
        callout: "ライン監査の前に、ハルモへ。",
      },
      scenario: {
        title: "バッチ2412-Bが検査で不合格。誰に連絡すべき？",
        subtitle: "品質保証が、バッチ2412-Bでクリップの割れを見つけました。一部はすでに出荷済みで、お客様には担当チームから最初に伝える必要があります。",
        steps: [
          {
            title: "影響する出荷を特定する",
            body: "Neuronはバッチを出荷記録や各顧客とつなげるので、品質保証と営業が同じリストをもとに動けます。",
            outcome: "発見から数分で、影響範囲が分かります。",
            panel: {
              type: "table",
              title: "バッチ2412-B · 出荷",
              sparkle: true,
              meta: "出荷3件",
              columns: ["顧客", "状況", "出典"],
              rows: [
                { name: "北見製作所", sub: "出荷2件", text: "12月2日と5日に納品。在庫中で未使用。", source: "12月5日" },
                { name: "ハルモ化学", sub: "出荷1件", text: "12月4日に納品。12月16日にライン監査。", source: "12月4日" },
                { name: "青葉株式会社", sub: "影響なし", text: "次回の納品は別のバッチ。", source: "12月9日" },
              ],
            },
          },
          {
            title: "担当チームに知らせる",
            body: "Neuronは各顧客を担当する営業とカスタマーサクセスに、何が起きたのか、何が分かっているのかを伝えます。",
            outcome: "お客様が、ほかの誰かから先に知らされることはありません。",
            panel: {
              type: "checklist",
              title: "バッチ2412-B · 対応",
              sparkle: true,
              items: [
                {
                  text: "影響する出荷を確認",
                  owner: { name: "石井", avatar: "man-2" },
                  detail: "品質保証",
                  tag: { label: "完了", tone: "ok" },
                },
                {
                  text: "担当営業に連絡",
                  owner: { name: "鈴木", avatar: "suzuki" },
                  detail: "北見・ハルモ",
                  tag: { label: "送信済み", tone: "ok" },
                },
                {
                  text: "お客様向けの報告を下書き",
                  owner: { name: "森", avatar: "woman-1" },
                  detail: "カスタマーサクセス",
                  tag: review,
                  primary: true,
                },
              ],
            },
          },
          {
            title: "お客様に経緯を伝える",
            body: "Neuronは事実、影響、今後の対応をまとめた報告を下書きします。送る前に担当者が確認します。",
            outcome: "お客様には、お詫びだけでなく、事実と対応策が届きます。",
            panel: {
              type: "email",
              title: "お客様への報告",
              badge: needsApproval,
              toLabel: "宛先",
              to: { name: "中村", org: "ハルモ化学", avatar: "man-1" },
              subjectLabel: "件名",
              subject: "バッチ2412-Bの調査結果と今後の対応について",
              greeting: "中村様",
              body: "バッチ2412-Bでクリップの割れが見つかり、12月4日にお届けした分も対象に含まれます。12月16日のライン監査までに代替品をお届けし、検査報告書は金曜日までにお送りいたします。",
            },
          },
        ],
      },
    },

    /* ================= 経営・部門責任者・プロジェクト推進 ================= */

    "leadership-stalled-projects": {
      title: "止まっている案件に、早く手を打てる",
      lead: "部門ごとの会話から、承認待ちの条件や未解決の論点を拾い、誰の判断が必要かを示します。",
      chat: {
        question: "ハルモのPoCが始まらないのはなぜ？",
        source: "3チームの会議8件から",
        answerTitle: "判断待ちの事項が2つあります。",
        answerBody: "PoCの範囲は川島さんの確認待ちです。経理は、見積もりの修正版を見るまで予算を承認しない方針です。",
        chips: ["PoC計画 · 12月11日", "経理定例 · 12月12日"],
        calloutLabel: "必要な判断",
        callout: "12月22日までに、岡田さんが予算を承認。",
      },
      scenario: {
        title: "ハルモのPoCが、3週間止まっているのはなぜ？",
        subtitle: "営業、技術、経理のそれぞれが、ほかのチームで止まっていると考えています。PoCは12月1日に始まる予定でした。",
        steps: [
          {
            title: "何が待ちになっているかを見る",
            body: "Neuronは各チームの会議から承認の条件や未解決の論点を拾い、一つの時系列にまとめます。",
            outcome: "遅れた日付だけでなく、本当の原因が見えます。",
            panel: {
              type: "timeline",
              title: "ハルモ / PoC計画",
              badge: { label: "停止中のアクション 2件", tone: "warn" },
              items: [
                { date: "11月20日", title: "PoCで合意", body: "ハルモと、12月1日開始・4週間のPoCで合意。" },
                { date: "12月4日", title: "範囲に疑問", body: "技術チームから、ラインデータの連携が含まれるのかと質問。" },
                {
                  date: "12月11日",
                  title: "予算が保留",
                  body: "経理が、承認の前に見積もりの修正版を求めている。",
                  highlight: true,
                },
              ],
            },
          },
          {
            title: "誰の判断が必要かを知る",
            body: "未解決の項目ごとに、誰が判断するのか、何を待っているのか、いつから止まっているのかを示します。",
            outcome: "適切な人に、適切な問いを投げかけられます。",
            panel: {
              type: "checklist",
              title: "停止中のアクション",
              sparkle: true,
              items: [
                {
                  text: "PoCの範囲を確定",
                  owner: { name: "川島", avatar: "man-4" },
                  detail: "期限：12月20日",
                  tag: needsApproval,
                },
                {
                  text: "PoCの予算を承認",
                  owner: { name: "岡田", avatar: "man-3" },
                  detail: "期限：12月22日",
                  tag: needsApproval,
                },
                {
                  text: "経理に見積もりの修正版を送付",
                  owner: { name: "鈴木", avatar: "suzuki" },
                  detail: "予算承認の前提",
                  tag: review,
                  primary: true,
                },
              ],
            },
          },
          {
            title: "止まっている案件を動かす",
            body: "Neuronは判断する人に必要な背景を添えて、短い依頼文を下書きします。送る前に内容を確認できます。",
            outcome: "PoCの開始日が、再び決まります。",
            panel: {
              type: "email",
              title: "経理への依頼",
              badge: needsApproval,
              toLabel: "宛先",
              to: { name: "岡田", org: "経理部", avatar: "man-3" },
              subjectLabel: "件名",
              subject: "ハルモPoC予算：見積もり修正版",
              greeting: "岡田さん",
              body: "PoCの見積もり修正版をお送りします。技術チームの提案どおり、ラインデータの連携は対象外としました。1月上旬にPoCを始められるよう、12月22日までにご承認いただけますでしょうか。",
            },
          },
        ],
      },
    },

    "leadership-win-loss": {
      title: "勝ち方と負け方が、会社の知識になる",
      lead: "受注と失注の理由を部門横断で整理し、価格、商品、提案の進め方のどこを見直すかを示します。",
      chat: {
        question: "今四半期、商談を落とした理由は？",
        source: "商談の会議42件から",
        answerTitle: "失注11件のうち7件で、予算が論点に。",
        answerBody: "失注の多くは、最初の見積もりの後で止まっていました。段階的な導入計画を示した商談は、受注率が高くなっています。",
        chips: ["商談レビュー · 9月30日", "営業定例 · 10月7日"],
        calloutLabel: "見直す価値あり",
        callout: "小さく始められるプランを用意する。",
      },
      scenario: {
        title: "今四半期、11件の商談を落としたのはなぜ？",
        subtitle: "受注率は38%から29%に下がりました。営業は価格のせい、商品企画は営業のせいと考え、全体像をつかめている人はいません。",
        steps: [
          {
            title: "理由を数える",
            body: "Neuronは営業、商品企画、カスタマーサクセスの会議で挙がった受注・失注の理由をまとめ、件数を数えます。",
            outcome: "個別の話ではなく、傾向をもとに話し合えます。",
            panel: {
              type: "bars",
              title: "商談レビュー · 今四半期",
              sparkle: true,
              meta: "失注11件",
              items: [
                { label: "予算への懸念", value: "7件", percent: 100, highlight: true },
                { label: "導入時期", value: "5件", percent: 71 },
                { label: "サポート体制", value: "3件", percent: 43 },
              ],
            },
          },
          {
            title: "受注と失注を比べる",
            body: "受注した商談の共通点と、失注した商談のつまずきを、根拠となる会話へのリンクと一緒に確認できます。",
            outcome: "すべての見直しを、実際の会話で裏付けられます。",
            panel: {
              type: "table",
              title: "受注と失注の比較",
              sparkle: true,
              meta: "今四半期",
              columns: ["傾向", "分かったこと", "出典"],
              rows: [
                { name: "段階的な導入", sub: "6件中5件受注", text: "小さく始め、結果を見てから拡大できた。", source: "9月12日" },
                { name: "全社導入の見積もり", sub: "9件中7件失注", text: "最初の見積もりの後で商談が止まった。", source: "9月30日" },
                { name: "現地での研修", sub: "4件中3件受注", text: "当社を選んだ理由として挙がった。", source: "10月7日" },
              ],
            },
          },
          {
            title: "見直す点を決める",
            body: "Neuronは価格、商品、提案の進め方で見直すべき点をまとめ、経営陣が議論して判断できるようにします。",
            outcome: "四半期ごとの勝ち負けが、会社の知識になります。",
            panel: {
              type: "brief",
              title: "概要 · 見直す点",
              sparkle: true,
              badge: { label: "経営会議で検討", tone: "neutral" },
              rows: [
                { label: "価格", text: "20ユーザーまでのスタータープランを追加。" },
                { label: "商品", text: "50名未満のチーム向けに、初期設定を短縮。" },
                { label: "提案の進め方", text: "段階的な導入計画を最初に示す。" },
                { label: "担当", text: "営業と商品企画の責任者。10月31日まで。", tone: "ok" },
              ],
            },
          },
        ],
      },
    },

    "leadership-decision-meetings": {
      title: "会議が、決める場になる",
      lead: "前回の決定とその理由、変わった条件、未解決の論点をそろえ、今回決めるべきことを提案します。",
      chat: {
        question: "明日の導入会議では、何を決める必要がある？",
        source: "これまでの会議3件から",
        answerTitle: "青葉の利用を、10名から50名に広げるかどうか。",
        answerBody: "パイロットは順調で、佐藤 健さんから50名への拡大を依頼されています。追加予算には、まだ田中 誠さんの承認が必要です。",
        chips: ["導入計画 · 10月2日", "青葉 · 10月9日"],
        calloutLabel: "今回決めること",
        callout: "50名での開始日。",
      },
      scenario: {
        title: "青葉の導入会議で、何を決めるべき？",
        subtitle: "会議は明日の10時です。前回はパイロットの結果がそろっておらず、何も決まらないまま終わりました。",
        steps: [
          {
            title: "前回の決定から始める",
            body: "Neuronは前回の決定とその理由、その後に起きたことを示します。",
            outcome: "最初の20分を、状況の確認に費やさずに済みます。",
            panel: {
              type: "timeline",
              title: "青葉 / 導入の判断",
              items: [
                { date: "9月9日", title: "パイロットを承認", body: "10名で開始し、2週間後に振り返る。" },
                { date: "9月30日", title: "パイロット完了", body: "10名中9名が、毎週Neuronを利用。" },
                {
                  date: "10月9日",
                  title: "新しい依頼",
                  body: "佐藤 健さんから、11月に50名へ拡大したいと依頼。",
                  highlight: true,
                },
              ],
            },
          },
          {
            title: "未解決の論点を確認する",
            body: "何が未解決で、誰が誰を待っているのかが分かるので、会議で決着をつけられることに集中できます。",
            outcome: "会議で本当に結論を出せる論点が分かります。",
            panel: {
              type: "table",
              title: "未解決の論点",
              sparkle: true,
              meta: "3件",
              columns: ["論点", "状況", "出典"],
              rows: [
                { name: "予算", sub: "青葉", text: "追加費用について、田中 誠さんの承認がまだ。", source: "10月9日" },
                { name: "研修", sub: "当社", text: "新しく加わる40名向けに、研修が2回必要。", source: "10月2日" },
                { name: "開始日", sub: "双方", text: "11月1日を提案中。未確定。", source: "10月9日" },
              ],
            },
          },
          {
            title: "決めることをそろえる",
            body: "Neuronはこの会議で決めるべきことを提案し、議題を下書きします。共有する前に、会議の主催者が調整できます。",
            outcome: "決定事項と担当者が決まった状態で、会議を終えられます。",
            panel: {
              type: "brief",
              title: "概要 · 導入計画",
              sparkle: true,
              badge: { label: "本日決定", tone: "warn" },
              rows: [
                { label: "決めること", text: "11月1日に50名で開始", tone: "ok" },
                { label: "前提", text: "田中 誠さんによる予算の承認" },
                { label: "決まらない場合", text: "開始は12月にずれ込む" },
                { label: "担当", text: "鈴木" },
              ],
            },
          },
        ],
      },
    },

    "leadership-cross-department": {
      title: "部門をまたぐ機会とリスクに、早く気づける",
      lead: "複数の部門で同じ顧客や課題が出ていれば知らせ、連携すべき部門を提案します。",
      chat: {
        question: "今週、複数のチームにまたがる問題はある？",
        source: "4部門の会議から",
        answerTitle: "北見の立ち上げが危ぶまれています。",
        answerBody: "調達は部品の納期遅れを報告し、サポートは北見からの新しい問い合わせに対応中です。一方で営業は、10月20日の立ち上げを約束したままです。",
        chips: ["調達 · 10月3日", "サポート · 10月6日"],
        calloutLabel: "集めるべきチーム",
        callout: "今週中に、営業・調達・サポートで。",
      },
      scenario: {
        title: "北見の立ち上げは、予定どおり進む？",
        subtitle: "各チームには小さな問題しか見えておらず、それらを結びつけた人はいません。北見は10月20日の立ち上げを予定しています。",
        steps: [
          {
            title: "点と点をつなぐ",
            body: "同じ顧客や課題が複数の部門の会議で出てくると、Neuronが気づいて結びつけます。",
            outcome: "まだ手を打てるうちに、リスクが見えます。",
            panel: {
              type: "tree",
              title: "立ち上げレビュー",
              sparkle: true,
              root: { text: "立ち上げ日が危うい", detail: "北見 · 10月20日", tag: { label: "リスク", tone: "warn" } },
              children: [
                { text: "納品の遅れ", detail: "コネクターが2週間遅延", tag: { label: "調達", tone: "ok" } },
                { text: "設定の問い合わせ2件が未解決", detail: "北見の情報システム部から", tag: { label: "サポート", tone: "ok" } },
                {
                  text: "お客様に状況を説明",
                  detail: "立ち上げの打ち合わせ前に",
                  tag: { label: "営業", tone: "solid" },
                  primary: true,
                },
              ],
            },
          },
          {
            title: "各チームが知っていることを並べる",
            body: "各部門が把握していることを並べて確認できます。元の会話へのリンクもついています。",
            outcome: "全員が同じ事実をもとに動けます。",
            panel: {
              type: "table",
              title: "話題に挙がった場所",
              sparkle: true,
              meta: "3部門",
              columns: ["部門", "発言内容", "出典"],
              rows: [
                { name: "調達", sub: "サプライヤー打合せ", text: "コネクターの納品が2週間遅れる。", source: "10月3日" },
                { name: "サポート", sub: "北見からの問い合わせ", text: "設定に関する問題が2件未解決。", source: "10月6日" },
                { name: "営業", sub: "週次定例", text: "立ち上げ日は10月20日で確定と説明。", source: "10月7日" },
              ],
            },
          },
          {
            title: "必要なチームを集める",
            body: "Neuronは連携すべきチームと、それぞれが持ち寄るべき情報を提案します。人を集める前に、責任者が確認します。",
            outcome: "北見には、3通りの説明ではなく、一つの計画が届きます。",
            panel: {
              type: "checklist",
              title: "次のアクションの提案",
              sparkle: true,
              badge: needsApproval,
              items: [
                {
                  text: "30分の立ち上げレビューを開催",
                  owner: { name: "近藤", avatar: "man-3" },
                  detail: "営業・調達・サポート",
                  tag: { label: "10月8日", tone: "neutral" },
                },
                {
                  text: "新しい納期を確定",
                  owner: { name: "石井", avatar: "man-2" },
                  detail: "調達",
                  tag: { label: "10月9日", tone: "neutral" },
                },
                {
                  text: "北見に新しいスケジュールを説明",
                  owner: { name: "鈴木", avatar: "suzuki" },
                  detail: "担当営業",
                  tag: review,
                  primary: true,
                },
              ],
            },
          },
        ],
      },
    },
  },
};
