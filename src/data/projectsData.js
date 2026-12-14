import { PROJECT_DEEP_DIVES } from './projectDeepDives.js'

export const PROJECT_CATEGORIES = [
  { id: 'all', en: 'All Projects', jp: '全プロジェクト' },
  { id: 'nlp-rag', en: 'LLM · NLP & RAG', jp: 'LLM・自然言語処理・RAG' },
  { id: 'edge-cv', en: 'Edge AI & Computer Vision', jp: 'エッジAI・画像認識' },
  { id: 'ml-rl', en: 'Machine Learning & RL', jp: '機械学習・強化学習' },
  { id: 'analytics-bi', en: 'Data Analytics & BI', jp: 'データ分析・BI可視化' },
  { id: 'data-fullstack', en: 'Data Eng & Full-Stack', jp: 'データ基盤・フルスタック' },
  { id: '3d-sim', en: '3D Graphics & Simulation', jp: '3DCG・物理アニメーション' },
]

export const POPULAR_TAGS = [
  'Python',
  'TensorFlow',
  'RAG',
  'BioBERT',
  'Coral TPU',
  'OpenCV',
  'SQL',
  'R',
  'Docker',
  'SHAP',
  'TypeScript',
  'scikit-learn',
]

const RAW_PROJECTS = [
  {
    id: 'dhlit',
    featured: true,
    category: 'nlp-rag',
    period: 'Spring 2026',
    thumbnail: 'assets/projects/dhlit.png',
    tags: ['Python', 'BioBERT', 'ChromaDB', 'RAG', 'Vertex AI', 'Gemini', 'Ollama', 'BERTopic', 'Streamlit'],
    metric: {
      value: '490,482',
      unit: { en: 'Papers Indexed · 92%+ Cosine Sim', jp: '論文ベクトル化・コサイン類似度92%超' },
    },
    links: {
      github: 'https://github.com/HardikChemburkar2402/DHLitSearch-capstone',
      live: null,
      huggingface: null,
    },
    en: {
      title: 'DHLitSearch — Large-Scale Literature Semantic Search & Multi-Backend RAG',
      subtitle: 'M.S. Data Science Capstone · University of Arizona (Team Lead, 3-Person Group)',
      star: {
        situation:
          'Systematic digital-health literature reviews require manually screening 5,000–10,000 abstracts over weeks; keyword search misses semantic synonyms while generic chatbots hallucinate uncited claims.',
        task:
          'Architect a domain-scale semantic retrieval and grounded question-answering engine over nearly half a million research papers while leading a 3-member graduate capstone team under Dr. Xiao Hu.',
        action:
          'Built a fault-tolerant checkpointed OpenAlex ingestion and DOI-deduplication pipeline for 490,482 papers, encoded 768-dim BioBERT vectors into a 10 GB ChromaDB store, layered BERTopic thematic clustering, and engineered a swappable multi-backend RAG router (Vertex AI → Gemini → local Ollama → BART fallback) served in Streamlit.',
        result:
          'Achieved 92%+ top-hit cosine similarity and 70–80% Precision@10 on retrieval benchmarks—turning weeks of manual literature screening into cited, source-grounded answers in seconds.',
      },
    },
    jp: {
      title: 'DHLitSearch — 49万件規模の医学・デジタルヘルス論文セマンティック検索＆マルチLLM対応RAG基盤',
      subtitle: 'アリゾナ大学大学院 修士総括プロジェクト（3名チーム代表）',
      star: {
        situation:
          'デジタルヘルス分野の文献調査では5,000〜10,000本の論文を手作業で選別するのに数週間を要し、従来のキーワード検索では文脈理解が不足し、汎用LLMでは出典不明のハルシネーションが課題となっていました。',
        task:
          '約50万件の学術論文を対象に、根拠論文を明示して即座に回答する高精度セマンティック検索・RAGシステムを設計し、3名チームの開発・進行を牽引すること。',
        action:
          'チェックポイント再開機能付きOpenAlex API収集とDOI重複排除により490,482件を精製し、768次元BioBERT埋め込みを10GBのChromaDBへ格納。さらにVertex AI・Gemini・ローカルOllama・BARTを自動切替するRAG推論層とBERTopicトピック分析をStreamlitアプリへ統合しました。',
        result:
          '検索ベンチマークでコサイン類似度92%超・Precision@10で70〜80%を達成し、数週間かかっていた文献スクリーニングを数秒の出典付き回答へ短縮しました。',
      },
    },
  },
  {
    id: 'hydrotek',
    featured: true,
    category: 'edge-cv',
    period: 'Jan 2023 – Mar 2024',
    thumbnail: 'assets/projects/hydrotek.png',
    tags: ['Python', 'TensorFlow', 'TensorFlow Lite', 'Coral TPU', 'OpenCV', 'Flask', 'Angular', 'Edge AI'],
    metric: {
      value: '~90%',
      unit: { en: 'Val Accuracy · 100% Offline TPU', jp: '検証精度・Coral TPU完全オフライン推論' },
    },
    links: {
      github: 'https://github.com/HardikChemburkar2402/Hydrotek-Farm-LLC-AI-Intern',
      live: null,
      huggingface: null,
    },
    en: {
      title: 'HydroTek Farm Edge-AI Pest Detection & Dual-Camera Plant Health System',
      subtitle: 'HydroTek Farm LLC Industry Project & B.Tech Capstone (3-Person Team Coordinator)',
      star: {
        situation:
          'Commercial hydroponic farms suffer rapid crop loss when early-stage pests go unnoticed, yet rural and indoor farm facilities cannot rely on high-bandwidth cloud GPU inference.',
        task:
          'Deliver a zero-cloud, real-time early pest-detection system spanning dual camera feeds, edge hardware acceleration, REST APIs, and operator alerting across web and mobile.',
        action:
          'Curated and hand-labeled custom hydroponic crop imagery, tuned a TensorFlow/Keras CNN with targeted augmentation, quantized weights to TensorFlow Lite on Google Coral TPU, built dual RGB + thermal OpenCV ingestion pipelines, and coordinated a 3-person team to ship Flask APIs + Ionic/Angular live-alert dashboards.',
        result:
          'Boosted early field detection accuracy from 35% to 82% (~90% CNN validation accuracy), achieved 100% offline edge execution, supported +25% crop-yield protection, and produced 2 first-author conference publications.',
      },
    },
    jp: {
      title: 'HydroTek Farm 水耕栽培向けエッジAI害虫早期検知＆RGB・熱画像モニタリングシステム',
      subtitle: 'HydroTek Farm LLC 実務インターン＆卒業研究（3名チーム代表）',
      star: {
        situation:
          '商業用水耕栽培ファームでは害虫の初期発見遅れが収穫減に直結する一方、農場現場は通信が不安定でクラウドGPU推論に依存できない制約がありました。',
        task:
          'クラウド通信ゼロで動作するエッジAIリアルタイム検知基盤を構築し、カメラ入力からAPI、Web・モバイル警報画面まで一貫したプロトタイプを完成させること。',
        action:
          '独自収集・ラベリングした作物画像でTensorFlow/Keras製CNNを学習・拡張し、TensorFlow Liteへ量子化してGoogle Coral TPUへ実装。さらにRGB＋サーマル2系統のOpenCV処理、Flask REST API、Ionic/Angular監視ダッシュボードを3名チームの連携主導により開発しました。',
        result:
          '現場検出精度を35%から82%へ引き上げ（検証精度約90%）、完全オフライン推論と収量25%改善に貢献。成果を基に筆頭著者として国際会議論文2本を発表しました。',
      },
    },
  },
  {
    id: 'podiumpulse',
    featured: true,
    category: 'data-fullstack',
    period: '2026 (In Active Development)',
    thumbnail: 'assets/projects/podiumpulse.png',
    tags: ['TypeScript', 'Next.js 15', 'Prisma', 'Tailwind CSS', 'Vitest', 'Offline PWA', 'AI-Augmented Eng'],
    metric: {
      value: '0 Error',
      unit: { en: 'Milli-Point Math · 7 Disciplines', jp: '整数ミリ演算ゼロ誤差・7競技種目対応' },
    },
    links: {
      github: null,
      live: null,
      huggingface: null,
      privateNote: {
        en: 'Active Build · AI-Augmented Full-Stack Architecture (Private Repo — Walkthrough Available)',
        jp: '現在開発進行中・AI支援駆動フルスタック設計（非公開リポジトリ・コード解説面談可）',
      },
    },
    en: {
      title: 'PodiumPulse — AI-Augmented Live Gymnastics Scoring & Arena Broadcast Platform',
      subtitle: 'Full-Stack Systems Architecture · Active Build Using Agentic AI Workflows + Deterministic Guardrails',
      star: {
        situation:
          'National and state gymnastics championships (FIG & Indian GFI/SGFI/Khelo India rules across 7 disciplines) face intermittent arena Wi-Fi and cannot tolerate IEEE-754 floating-point tie-break errors or lost judge scores.',
        task:
          'Architect an ongoing, production-grade multi-tournament scoring, club accreditation, and 16:9 HDMI arena broadcast platform leveraging modern AI-assisted development tools without sacrificing deterministic reliability.',
        action:
          'Directed AI coding workflows under strict architectural contracts: implemented isomorphic integer milli-point scoring formulas backed by Vitest test suites, Prisma RBAC/audit schemas in Next.js 15 + TypeScript, and a dual Cloud-SSE + offline Chromebook IndexedDB/BroadcastChannel fallback.',
        result:
          'Demonstrates rapid AI-augmented engineering velocity paired with production discipline: 8 integrated tournament modules, zero floating-point scoring drift across 7 disciplines, and instant zero-internet arena TV synchronization (currently in active iterative refinement).',
      },
    },
    jp: {
      title: 'PodiumPulse — AI支援開発×厳格テスト設計による体操競技ライブ採点・会場放映プラットフォーム',
      subtitle: 'フルスタック設計（現在開発進行中・AIコーディング支援ツールと決定論的ガードレールの融合）',
      star: {
        situation:
          '体操競技大会（国際FIGおよびインド国内7種目規定）では、体育館の通信断リスクがある中、浮動小数点誤差による順位ミスや採点データ消失が許されない厳しい要件があります。',
        task:
          '最新のAI開発支援ツールを積極的に活用して開発速度を最大化しつつ、採点ロジックの正確性とオフライン耐性を100%保証する大会運営基盤を構築すること（現在も継続開発中）。',
        action:
          'AIツールを明確な設計仕様とVitest自動テスト制約の下で統制し、Next.js 15・TypeScript・Prismaによる8機能モジュールを構築。整数ミリポイント演算によるゼロ誤差採点エンジンと、通信断でもChromebookからHDMI大型画面へ即同期するIndexedDB＋BroadcastChannel機構を実装しました。',
        result:
          '7種目の採点規定で浮動小数点誤差ゼロを達成し、クラウドSSEと完全オフライン会場放映の両立を実現。AI活用力と堅牢なソフトウェア工学を両立した進行中プロダクトです。',
      },
    },
  },
  {
    id: 'sentiment-nn',
    featured: true,
    category: 'nlp-rag',
    period: 'Spring 2025',
    thumbnail: 'assets/projects/sentiment-nn.png',
    tags: ['Python', 'Keras', 'TensorFlow', 'CNN / RNN', 'Hugging Face', 'NLP'],
    metric: {
      value: '0.85',
      unit: { en: 'Micro-F1 · 3,110 Test Dialogues', jp: 'Micro-F1達成・未学習対話3,110件' },
    },
    links: {
      github: 'https://github.com/HardikChemburkar2402/Neural-Network---INFO-557',
      live: null,
      huggingface: 'https://huggingface.co/hxrdik24/nn-sentiment-analysis',
    },
    en: {
      title: 'Multi-Label Conversational Sentiment Neural Network (Hugging Face Release)',
      subtitle: 'University of Arizona — INFO 557 CodaBench Competition Project',
      star: {
        situation:
          'Conversational utterances frequently express overlapping emotions at once, causing standard single-label classifiers and untuned architectures to underperform on imbalanced dialogue corpora.',
        task:
          'Design, train, and publicly package a scratch-built neural network capable of 7-label multi-label classification across 6,260+ training dialogues and 3,110 blind CodaBench test dialogues.',
        action:
          'Engineered custom vocabulary indexing, tokenization, and sequence padding; built and systematically compared custom 1D-CNN and RNN architectures in Keras with dropout, learning-rate scheduling, and label-threshold calibration; published weights and tokenizer to Hugging Face Hub.',
        result:
          'Scored 0.85 Micro-F1 on 3,110 unseen competition test dialogues and delivered a one-command reproducible public inference package at huggingface.co/hxrdik24/nn-sentiment-analysis.',
      },
    },
    jp: {
      title: 'マルチラベル対話感情分類ニューラルネットワーク（Hugging Faceモデル公開）',
      subtitle: 'アリゾナ大学大学院 — INFO 557 CodaBenchコンペティション開発',
      star: {
        situation:
          '日常対話テキストには複数の感情が同時に含まれるため、単一ラベル分類や未調整のネットワークではクラス不均衡により精度が伸び悩む課題がありました。',
        task:
          '6,260件超の対話データから7種の感情を同時予測する深層学習モデルをスクラッチで構築し、3,110件の未公開テストデータで高精度を達成・公開すること。',
        action:
          '独自のトークン化・語彙構築・パディング処理を実装し、Kerasにてカスタム1D-CNNとRNNを設計・比較。正則化と学習率制御、ラベル別閾値調整を行い、学習済み重みとトークナイザをHugging Face Hubへ公開しました。',
        result:
          'CodaBenchコンペの未学習対話3,110件で 0.85 Micro-F1 を記録し、誰でも再現推論できる公開モデルパッケージとしてリリースしました。',
      },
    },
  },
  {
    id: 'tucson-crime',
    featured: true,
    category: 'analytics-bi',
    period: 'Aug 2024 – Dec 2024',
    thumbnail: 'assets/projects/tucson-crime.png',
    tags: ['R', 'dplyr', 'ggplot2', 'lubridate', 'Quarto', 'GIS', 'Data Storytelling'],
    metric: {
      value: '181,688',
      unit: { en: 'Police Logs Cleaned · 6-Person Team', jp: '警察記録解析・6名チーム共同開発' },
    },
    links: {
      github: 'https://github.com/HardikChemburkar2402/Tucson-crime-analysis',
      live: 'https://info-526-f24.github.io/project-01-VIZards/dashboard.html',
      huggingface: null,
    },
    en: {
      title: 'Tucson PD Crime Spatial & Temporal Intelligence Dashboard',
      subtitle: 'University of Arizona — INFO 526 Public-Safety Analytics',
      star: {
        situation:
          'Six years of raw Tucson Police Department incident logs (Jan 2018 – May 2024) contained inconsistent timestamps, unvalidated coordinates, and fragmented ward records unusable by civic planners.',
        task:
          'Transform raw municipal logs into a verified spatiotemporal dataset and ship an interactive public-safety dashboard with a 6-person analytics team.',
        action:
          'Parsed timestamps, standardized data types, and validated GIS coordinates across 181,688 incidents into a clean 14-column R dataset (dplyr, lubridate); built choropleth ward maps and hourly/yearly offense breakdowns in ggplot2 & Quarto while coordinating 6-person Git workflows.',
        result:
          'Pinpointed Ward 3 and evening hours as persistent high-concentration zones and shipped a live interactive Quarto dashboard enabling evidence-based patrol allocation.',
      },
    },
    jp: {
      title: 'ツーソン市警察 18万件の犯罪時空間解析＆インタラクティブ治安ダッシュボード',
      subtitle: 'アリゾナ大学大学院 — INFO 526 公共安全データ分析（6名チーム）',
      star: {
        situation:
          'ツーソン市警察の約6年間（2018〜2024年）の生ログは日時形式の不統一や座標欠損が多く、行政担当者が地域別の治安傾向を把握できない状態でした。',
        task:
          '18万件超の記録を信頼できる分析基盤へ整形し、6名チームで一般・行政向けに分かりやすい対話型Webダッシュボードを公開すること。',
        action:
          'R言語（dplyr, lubridate）で181,688件の日時解析・型統一・GIS座標検証を行い14列のクリーンデータセットを構築。ggplot2とQuartoで地区別コロプレス地図や時間帯別推移を設計し、6名チームのGit運用とレイアウト統合を主導しました。',
        result:
          '第3地区（Ward 3）および夜間帯の持続的な犯罪集中を定量特定し、警備リソース配分を支援する公開Webダッシュボードをリリースしました。',
      },
    },
  },
  {
    id: 'telco-churn',
    featured: true,
    category: 'ml-rl',
    period: 'Spring 2026',
    thumbnail: 'assets/projects/telco-churn.png',
    tags: ['Python', 'scikit-learn', 'XGBoost', 'SHAP', 'pandas', 'Decision Science'],
    metric: {
      value: '+$46,150',
      unit: { en: 'Test Profit Lift · 0.845 ROC-AUC', jp: 'テストセット利益改善額・AUC 0.845' },
    },
    links: {
      github: 'https://github.com/HardikChemburkar2402/telco-churn-prediction',
      live: null,
      huggingface: null,
    },
    en: {
      title: 'Telco Customer Churn & Profit-Optimized SHAP Retention Engine',
      subtitle: 'End-to-End Decision Science & Explainable ML Pipeline',
      star: {
        situation:
          'Most churn models stop at reporting ~0.84 AUC with a default 0.50 cutoff, ignoring the business reality that losing a subscriber costs ~7× more than sending a retention incentive.',
        task:
          'Connect churn probability modeling directly to retention-campaign unit economics and provide customer-level explanations for retention agents.',
        action:
          'Benchmarked regularized Logistic Regression against XGBoost in Python, formulated an expected-profit objective over true/false positive retention costs to sweep decision thresholds, and generated global + per-customer SHAP attribution plots.',
        result:
          'Achieved 0.845 Test ROC-AUC (0.66 Average Precision) and discovered an optimal 0.29 profit threshold delivering +$46,150 net profit lift over the default 0.50 cutoff while isolating month-to-month contracts, early tenure, and fiber pricing as top churn drivers.',
      },
    },
    jp: {
      title: '通信キャリア顧客解約予測＆利益最大化閾値・SHAP説明可能AIエンジン',
      subtitle: '機械学習×マーケティング投資対効果（ROI）最適化プロジェクト',
      star: {
        situation:
          '一般的な解約予測は「AUC 0.84・デフォルト閾値0.50」で終わりがちですが、実務では解約見落とし損失が引き留め施策コストの約7倍に上るという収益構造が反映されていませんでした。',
        task:
          '予測確率を引き留め施策の損益モデルと直結させ、現場担当者が納得してアクションできる説明可能なリテンション基盤を構築すること。',
        action:
          'Python（scikit-learn, XGBoost）でモデル比較を行い、施策コストとLTV損失を組み込んだ期待利益関数で最適閾値を探索。さらにSHAPで全体要因および顧客個別の解約理由を可視化しました。',
        result:
          'テストROC-AUC 0.845を達成し、閾値を0.50から0.29へ最適化することでテストセット単体で+$46,150の純利益改善を実証。月次契約・初期契約期間・光回線価格感度の3大要因を特定しました。',
      },
    },
  },
  {
    id: 'retail-eda',
    featured: false,
    category: 'analytics-bi',
    period: 'Apr 2026',
    thumbnail: 'assets/projects/retail-eda.png',
    tags: ['Python', 'pandas', 'Matplotlib', 'Seaborn', 'Business Intelligence'],
    metric: {
      value: '-0.86',
      unit: { en: 'Discount-Margin Corr · 9,994 Orders', jp: '割引率と利益率の強い負相関（9,994件）' },
    },
    links: {
      github: 'https://github.com/HardikChemburkar2402/retail-superstore-eda',
      live: null,
      huggingface: null,
    },
    en: {
      title: 'Retail Superstore Profitability & 20% Discount Cliff Audit',
      subtitle: 'Commercial Margin Forensics Over $2.3M Revenue',
      star: {
        situation:
          'Across four years and $2.3M in US retail transactions (9,994 orders), headline revenue was growing yet 1 in 5 orders was actively losing money.',
        task:
          'Audit product, regional, seasonal, and promotional drivers to pinpoint exact margin leakage and prescribe pricing guardrails.',
        action:
          'Executed univariate, bivariate, correlation, sub-category, and quarterly time-series diagnostics in Python (pandas, Seaborn) across all 9,994 line items.',
        result:
          'Proved a -0.86 correlation between discount rate and profit margin—revealing that every discount tier above 20% loses money (-$299/order at 40%+), Tables bled -$17,725, and Technology earned 8× Furniture profit.',
      },
    },
    jp: {
      title: '米国小売スーパーストア9,994件の収益構造監査＆「割引率20%赤字境界」の特定',
      subtitle: '売上230万ドル規模の利益漏洩フォレンジック分析',
      star: {
        situation:
          '4年間で売上230万ドル（9,994注文）を計上しながらも、全注文の5件に1件が赤字になっている原因が経営陣に見えていませんでした。',
        task:
          '商品カテゴリ・地域・季節・割引施策を多角的に監査し、赤字注文の構造的原因と価格ガードレールを導き出すこと。',
        action:
          'Python（pandas, Matplotlib, Seaborn）で単変量・二変量・相関・時系列・サブカテゴリ別損益分析を体系的に実施し、経営報告レポートを作成しました。',
        result:
          '割引率と利益率に -0.86 の強い負の相関を発見。「20%超の割引は常に赤字（40%以上では1注文平均299ドルの損失）」「技術系商材は家具の8倍の利益効率」という明確な改善指針を提示しました。',
      },
    },
  },
  {
    id: 'docker-etl',
    featured: false,
    category: 'data-fullstack',
    period: 'Sep 2026',
    thumbnail: 'assets/projects/docker-etl.png',
    tags: ['Python', 'Docker', 'PostgreSQL', 'OpenSearch', 'FastAPI', 'SQL', 'ETL'],
    metric: {
      value: '3-Tier',
      unit: { en: 'Docker ETL · Instant OpenSearch API', jp: 'Docker完結3層ETL＋高速検索API' },
    },
    links: {
      github: 'https://github.com/HardikChemburkar2402/etl-demo-project',
      live: null,
      huggingface: null,
    },
    en: {
      title: 'Containerized E-Commerce PostgreSQL → OpenSearch ETL & FastAPI Engine',
      subtitle: 'End-to-End Dockerized Data Engineering Pipeline',
      star: {
        situation:
          'Analytical reporting directly against normalized operational e-commerce tables suffers from expensive multi-table SQL JOIN bottlenecks as order and review volumes scale.',
        task:
          'Build a reproducible, single-command containerized ETL and low-latency analytical search API for real-time country/category/margin reporting.',
        action:
          'Orchestrated PostgreSQL (auto-seeded relational schemas), a Python ETL enrichment engine computing profit margins and review sentiment into denormalized JSON documents, and an OpenSearch + FastAPI REST service via Docker Compose.',
        result:
          'Eliminated reporting-time SQL JOIN overhead and delivered instant `/api/reports/sales-overview` and filtered keyword search endpoints reproducible via `docker compose up`.',
      },
    },
    jp: {
      title: 'Docker完結型ECデータパイプライン（PostgreSQL → Python ETL → OpenSearch & FastAPI）',
      subtitle: '高速ビジネスレポーティングのための3層データエンジニアリング基盤',
      star: {
        situation:
          '正規化された業務RDB上で直接集計レポートを実行すると、注文・レビュー増加に伴い複数テーブルJOINの遅延がボトルネックとなります。',
        task:
          '業務DBからデータを抽出・指標付加し、高速検索エンジン経由で即座に集計APIを返すコンテナ完結型ETL基盤を構築すること。',
        action:
          'Docker Compose上にPostgreSQL、利益率・レビュー感情スコアを算出して非正規化JSONへ変換するPython ETLエンジン、およびOpenSearch＋FastAPIレポートAPIの3層構成を実装しました。',
        result:
          'レポート実行時の重いSQL JOINを解消し、国別・カテゴリ別売上集計や全文検索をミリ秒単位で応答する再現性の高いデータ基盤を実現しました。',
      },
    },
  },
  {
    id: 'brazilian-ecom',
    featured: false,
    category: 'analytics-bi',
    period: 'Spring 2025',
    thumbnail: 'assets/projects/brazilian-ecom.png',
    tags: ['Python', 'pandas', 'Plotly', 'scikit-learn', 'SQL', 'E-Commerce'],
    metric: {
      value: '100K+',
      unit: { en: 'Olist Orders · 8 Relational Schemas', jp: 'Olist注文データ・8テーブル統合分析' },
    },
    links: {
      github: 'https://github.com/HardikChemburkar2402/INFO-511-FoDS---Final-Project-',
      live: null,
      huggingface: null,
    },
    en: {
      title: 'Brazilian E-Commerce (Olist) Logistics & Customer Satisfaction Analytics',
      subtitle: 'University of Arizona — INFO 511 Foundations of Data Science (2-Person Team)',
      star: {
        situation:
          'Marketplace operators across Brazil face complex delivery delays across distant states that silently erode customer review scores and repeat purchasing.',
        task:
          'Join and model 8 relational Olist marketplace schemas (100K+ orders, 2016–2018) to uncover logistics bottlenecks, payment trends, and review-score predictors.',
        action:
          'Merged orders, items, payments, reviews, sellers, and geolocation tables in Python; engineered delivery-delta and regional features; built interactive Plotly visual narratives and scikit-learn predictive baselines.',
        result:
          'Quantified how late-delivery variance drives 1-star review spikes across regional corridors, providing actionable seller-SLA and logistics benchmarks.',
      },
    },
    jp: {
      title: 'ブラジル大規模EC（Olist 10万件超）配送遅延・顧客満足度マルチテーブル分析',
      subtitle: 'アリゾナ大学大学院 — INFO 511 データサイエンス基礎最終プロジェクト',
      star: {
        situation:
          '広大な国土を持つECマーケットプレイスでは、州をまたぐ配送遅延が顧客レビュースコア低下や離脱を招くものの、複数テーブルにまたがる要因特定が困難でした。',
        task:
          '注文・決済・レビュー・出品者・位置情報の計8つのリレーショナルCSV（10万件超）を統合し、配送品質と顧客満足度の関係を定量モデル化すること。',
        action:
          'Python（pandas, NumPy）で8スキーマを結合・前処理し、予定配達日との差分特徴量を設計。Plotlyによる対話的可視化とscikit-learnによる満足度予測モデルを構築しました。',
        result:
          '地域間ルート別の配送遅延が低評価レビュー急増に与える閾値を明確化し、出品者SLA改善に向けた示唆を導出しました。',
      },
    },
  },
  {
    id: 'statistical-nlp',
    featured: false,
    category: 'nlp-rag',
    period: '2025',
    thumbnail: 'assets/projects/statistical-nlp.png',
    tags: ['Python', 'TF-IDF', 'scikit-learn', 'Transformers', 'BLEU / ROUGE', 'pytest'],
    metric: {
      value: '4.0 GPA',
      unit: { en: 'A Grade · Pytest-Verified NLP Suite', jp: '最高評価A・自動テスト完備NLP群' },
    },
    links: {
      github: 'https://github.com/HardikChemburkar2402/INFO-555---Applied-NLP-',
      live: null,
      huggingface: null,
    },
    en: {
      title: 'Statistical & Applied NLP Suite: Sequence Labeling, TF-IDF & Pretrained LMs',
      subtitle: 'University of Arizona — Applied & Statistical NLP Engineering',
      star: {
        situation:
          'Production NLP teams need engineers who understand tokenization, sequence tagging, and BLEU/ROUGE/F1 evaluation mechanics beneath high-level LLM wrappers.',
        task:
          'Implement end-to-end preprocessing, statistical TF-IDF + ensemble classifiers, sequence labelers, and pretrained language model pipelines passing strict automated unit-test suites.',
        action:
          'Engineered modular NLP pipelines covering custom regex/token normalization, n-gram TF-IDF ensembles, sequence labeling, custom data collators, and BLEU/ROUGE generation evaluators verified with pytest.',
        result:
          'Earned A (4.0) grades across graduate NLP tracks with fully reproducible, test-verified implementations bridging classical statistical NLP and modern transformers.',
      },
    },
    jp: {
      title: '統計・応用自然言語処理スイート（前処理・系列ラベリング・事前学習LM評価）',
      subtitle: 'アリゾナ大学大学院 — INFO 555 / 557 自然言語処理パイプライン群',
      star: {
        situation:
          '実務のNLP開発では高レベルAPIを呼ぶだけでなく、トークン化や系列ラベリング、BLEU/ROUGE/F1評価の内部挙動を正確に制御する基礎力が求められます。',
        task:
          '前処理、TF-IDF＋アンサンブル分類、系列ラベリング、事前学習済み言語モデルのファインチューニングを厳格な自動テスト基準の下で実装すること。',
        action:
          'Pythonでカスタム前処理器、データコレータ、統計特徴量分類器、BLEU/ROUGE評価器をモジュール設計し、pytestによる単体テスト検証を徹底しました。',
        result:
          '大学院NLP科目で最高評価（A / 4.0）を獲得し、古典的統計手法からTransformerまで一貫して扱える再現性の高いコード基盤を確立しました。',
      },
    },
  },
  {
    id: 'sparks-analytics',
    featured: false,
    category: 'analytics-bi',
    period: 'Dec 2022 – Jan 2023',
    thumbnail: 'assets/projects/sparks-analytics.png',
    tags: ['Python', 'pandas', 'scikit-learn', 'Matplotlib', 'Regression', 'K-Means'],
    metric: {
      value: 'R² = 0.88',
      unit: { en: 'Exam Predictor · 5 Domain Studies', jp: '予測決定係数0.88・4領域5事例完遂' },
    },
    links: {
      github: 'https://github.com/HardikChemburkar2402/Sparks-Foundation-Internship',
      live: null,
      huggingface: null,
    },
    en: {
      title: 'Multi-Domain Analytics Suite: Student Regression, K-Means & IPL Strategy',
      subtitle: 'The Sparks Foundation Data Science & Business Analytics Internship',
      star: {
        situation:
          'Decision-makers across education, botanical classification, and professional cricket sponsorships needed clear, validated models from raw tabular records.',
        task:
          'Deliver 5 standalone supervised, unsupervised, and exploratory analytics case studies within a fast 2-month internship sprint.',
        action:
          'Trained and validated a linear regression exam-score predictor (MAE, RMSE, R²), applied Elbow-validated K-Means clustering (K=3) on Iris features, and quantified IPL toss-to-win probabilities in Python.',
        result:
          'Achieved R² = 0.88 (88.05% test score) on student performance prediction and uncovered a 61% field-first toss preference informing sports sponsorship targeting.',
      },
    },
    jp: {
      title: 'マルチドメイン分析スイート（成績回帰予測・K-Meansクラスタリング・スポーツ戦略分析）',
      subtitle: 'The Sparks Foundation インターンシップ実務ケーススタディ群',
      star: {
        situation:
          '教育・分類問題・プロクリケット（IPL）スポンサー戦略など異なる領域のデータに対し、短期間で根拠ある予測モデルと可視化レポートを提供する必要がありました。',
        task:
          '2ヶ月間のインターン期間中に、教師あり学習・教師なし学習・探索的データ分析を網羅する5件のケーススタディを完遂すること。',
        action:
          'Python（pandas, scikit-learn）で試験スコア線形回帰モデル（MAE/RMSE検証）、エルボー法による最適クラスタ検証（K=3）、IPL勝敗要因の統計分析を実装しました。',
        result:
          '成績予測で R² = 0.88（88.05%）を達成し、IPLコイントス勝者の61%が先攻守備を選択する傾向を定量化するなど実務的な示唆を提供しました。',
      },
    },
  },
  {
    id: 'sign-language',
    featured: false,
    category: 'edge-cv',
    period: 'Sep 2022 – Oct 2022',
    thumbnail: 'assets/projects/sign-language.png',
    tags: ['Python', 'TensorFlow', 'OpenCV', 'Deep Learning', 'Computer Vision'],
    metric: {
      value: '95%',
      unit: { en: 'Real-Time Gesture Accuracy', jp: 'リアルタイム手話認識精度95%' },
    },
    links: {
      github: null,
      live: null,
      huggingface: null,
    },
    en: {
      title: 'Real-Time Sign Language Detection System for Accessibility',
      subtitle: 'Deep Learning & Computer Vision Assistive Pipeline (Collaborative Project)',
      star: {
        situation:
          'Deaf and hard-of-hearing individuals encounter daily communication barriers when interacting with services and video tools that lack real-time sign interpretation.',
        task:
          'Engineer a low-latency computer vision and deep learning gesture classifier capable of recognizing hand signs accurately from live camera streams.',
        action:
          'Built an OpenCV frame-capture and hand-region preprocessing pipeline paired with a TensorFlow deep neural network trained across varied lighting and hand orientations.',
        result:
          'Achieved 95% sign-language recognition accuracy in real-time camera evaluation, demonstrating accessible assistive AI execution.',
      },
    },
    jp: {
      title: 'アクセシビリティ向上のためのリアルタイム手話認識AIシステム',
      subtitle: '深層学習×コンピュータビジョン支援技術プロジェクト',
      star: {
        situation:
          '聴覚障がいのある方との日常対話やオンライン窓口において、手話をリアルタイムでテキスト変換できる軽量な視覚支援ツールが求められていました。',
        task:
          'ライブカメラ映像から手指ジェスチャーを低遅延かつ高精度に識別する深層学習パイプラインを構築すること。',
        action:
          'OpenCVによるリアルタイム映像取得・手領域前処理と、照明変化や角度差に頑健なTensorFlow深層学習分類モデルを組み合わせて学習・評価を実施しました。',
        result:
          'リアルタイム評価において認識精度 95% を達成し、バリアフリー意思疎通を支える実用的な画像認識技術を実証しました。',
      },
    },
  },
  {
    id: 'movie-rec',
    featured: false,
    category: 'ml-rl',
    period: 'Feb 2023 – Mar 2023',
    thumbnail: 'assets/projects/movie-rec.png',
    tags: ['Python', 'scikit-learn', 'pandas', 'Recommender Systems'],
    metric: {
      value: '+20%',
      unit: { en: 'Recommendation Relevance Lift', jp: 'レコメンド適合度20%向上' },
    },
    links: {
      github: null,
      live: null,
      huggingface: null,
    },
    en: {
      title: 'Hybrid Collaborative & Content-Based Movie Recommendation Engine',
      subtitle: 'Personalization & Matrix Similarity Pipeline',
      star: {
        situation:
          'Pure content-based recommenders trap users in narrow genre filter bubbles, while pure collaborative filtering suffers on cold-start or sparse rating histories.',
        task:
          'Build a hybrid recommendation engine blending collaborative user-item patterns with content metadata similarity to improve top-N relevance.',
        action:
          'Engineered TF-IDF/cosine metadata similarity vectors alongside user-rating collaborative filtering in Python (pandas, scikit-learn) with adaptive hybrid score blending.',
        result:
          'Delivered a +20% improvement in personalized recommendation relevance compared to single-method baselines.',
      },
    },
    jp: {
      title: '協調フィルタリング×コンテンツベース融合型ハイブリッド映画推薦エンジン',
      subtitle: 'パーソナライズ推薦アルゴリズム設計プロジェクト',
      star: {
        situation:
          'コンテンツベース単独では推薦が単調化し、協調フィルタリング単独では評価履歴が少ない作品・ユーザーで精度が落ちるコールドスタート課題がありました。',
        task:
          'ユーザー行動履歴と作品メタデータ類似度を組み合わせ、推薦リストの適合度を高めるハイブリッド推薦エンジンを構築すること。',
        action:
          'Python（pandas, scikit-learn）で作品特徴のコサイン類似度行列とユーザー評価ベースの協調フィルタリングを実装し、適応的スコア統合ロジックを設計しました。',
        result:
          '単一手法ベースラインと比較して、パーソナライズ推薦の適合度を +20% 向上させました。',
      },
    },
  },
  {
    id: 'rl-snake',
    featured: false,
    category: 'ml-rl',
    period: 'Sep 2023 – Oct 2023',
    thumbnail: 'assets/projects/rl-snake.png',
    tags: ['Python', 'Reinforcement Learning', 'AI Agents', 'Simulation'],
    metric: {
      value: '70%',
      unit: { en: 'Win Rate in High-Complexity States', jp: '高難度盤面での勝率70%達成' },
    },
    links: {
      github: null,
      live: null,
      huggingface: null,
    },
    en: {
      title: 'Adaptive Reinforcement Learning Autonomous Game Agent',
      subtitle: 'Dynamic Sequential Decision-Making & Reward Shaping',
      star: {
        situation:
          'Sequential pathfinding in tightening grid environments causes greedy agents to self-trap once body length and board density increase.',
        task:
          'Train a reinforcement learning agent capable of balancing immediate reward capture against long-horizon survival in complex board states.',
        action:
          'Designed compact state representations (danger proximity, heading, target vectors), shaped survival/goal rewards, and trained an epsilon-scheduled RL policy in Python.',
        result:
          'Achieved a 70% win/completion rate in high-complexity scenarios, showcasing practical reward shaping and sequential policy optimization.',
      },
    },
    jp: {
      title: '強化学習による自律型ゲームエージェント最適化（AI Snake Agent）',
      subtitle: '動的環境における逐次意思決定・報酬設計プロジェクト',
      star: {
        situation:
          '盤面が狭まる逐次意思決定環境では、短期報酬のみを追う貪欲法エージェントは自己衝突に陥りやすく長期生存が困難でした。',
        task:
          '即時報酬獲得と長期的な生存経路確保を両立する強化学習エージェントを設計・学習させること。',
        action:
          '周囲の危険度・進行方向・目標相対位置を圧縮した状態空間と報酬シェイピングをPythonで設計し、探索率減衰スケジュールを用いて方策を最適化しました。',
        result:
          '高難度シナリオにおいて勝率 70% を達成し、動的環境下での強化学習・報酬設計の実践力を実証しました。',
      },
    },
  },
  {
    id: 'cv-suite',
    featured: false,
    category: 'edge-cv',
    period: '2022 – 2023',
    thumbnail: 'assets/projects/cv-suite.png',
    tags: ['Python', 'OpenCV', 'HOG Features', 'TensorFlow', 'Computer Vision'],
    metric: {
      value: '2 Pipelines',
      unit: { en: 'HOG Digit & Face-Mask CV Suite', jp: 'HOG文字認識＆マスク検知の2基盤' },
    },
    links: {
      github: 'https://github.com/HardikChemburkar2402/AI_in_Sports_Data_Analytics',
      live: null,
      huggingface: null,
    },
    en: {
      title: 'HOG Digit Recognition & Face-Mask Computer Vision Case Studies',
      subtitle: 'IIT Bombay "Aavhan Unify" Techobyte Workshop & OpenCV Vision Suite',
      star: {
        situation:
          'Lightweight embedded cameras often need fast classical descriptor baselines (HOG) alongside CNN classifiers to balance compute budget and accuracy.',
        task:
          'Build and compare classical Histogram of Oriented Gradients (HOG) digit recognition against deep-learning face-mask classification pipelines.',
        action:
          'Implemented HOG feature extraction + serialized classifiers for handwritten/printed digit images alongside a CNN face-mask detector over curated train/test image splits in Python & OpenCV.',
        result:
          'Delivered two self-contained, fast-inference vision case studies bridging classical feature descriptors and convolutional neural networks.',
      },
    },
    jp: {
      title: 'HOG特徴量数字認識＆リアルタイム顔マスク検知コンピュータビジョンスイート',
      subtitle: 'IIT Bombay Techobyte技術ワークショップ＆OpenCV実践研究',
      star: {
        situation:
          '計算資源の限られたカメラ端末では、深層学習CNNだけでなく軽量な古典的画像特徴量（HOG）との使い分けが重要になります。',
        task:
          'HOG（勾配方向ヒストグラム）による数字認識と、CNNによるマスク着用検知の2種類の画像認識パイプラインを構築・比較すること。',
        action:
          'PythonとOpenCVを用い、HOG特徴抽出＋分類器シリアライズ処理と、マスク着用・非着用データセットに対する画像前処理・学習パイプラインを実装しました。',
        result:
          '古典的特徴記述子と深層学習の双方を実装レベルで比較検証できる2つの高速ビジョン基盤を完成させました。',
      },
    },
  },
  {
    id: 'sports-car-3d',
    featured: false,
    category: '3d-sim',
    period: 'Aug 2023 – Sep 2023',
    thumbnail: 'assets/projects/sports-car-3d.png',
    tags: ['Blender', 'Cycles Render', 'HDRI Lighting', '3D Modeling', 'Physics Animation'],
    metric: {
      value: 'Cycles 3D',
      unit: { en: 'HDRI Shaders & Suspension Rig', jp: 'Cycles物理レンダリング＆挙動制御' },
    },
    links: {
      github: 'https://github.com/HardikChemburkar2402/Computer-Graphics-and-Virutal-Reality',
      live: null,
      huggingface: null,
    },
    en: {
      title: 'Photorealistic 3D Sports Car Modeling, Shader & Suspension Animation',
      subtitle: 'Computer Graphics & Virtual Reality (CGVR) Capstone (2-Person Team)',
      star: {
        situation:
          'Achieving believable automotive motion in 3D graphics requires physically accurate surface shaders, environmental HDRI reflections, and coupled wheel-suspension kinematics.',
        task:
          'Model an aerodynamic sports car from polygonal meshes and render a smooth, physically grounded motion sequence with optimized render times.',
        action:
          'Modeled detailed bodywork, headlights, and wheels in Blender; authored metallic paint and refractive glass materials; lit the scene with HDRI + studio spotlights; rigged wheel rotation and suspension dynamics in Cycles.',
        result:
          'Produced multi-angle photorealistic renders and smooth acceleration sequences demonstrating strong spatial math, visual craft, and rendering optimization.',
      },
    },
    jp: {
      title: 'Blender Cyclesによるフォトリアル3Dスポーツカーモデリング＆サスペンション物理アニメーション',
      subtitle: 'コンピュータグラフィックス＆VR（CGVR）キャップストーン開発',
      star: {
        situation:
          'リアルな車両CG映像の制作には、精密なポリゴン造形だけでなく物理ベースの金属・ガラス質感、HDRI環境光、車輪とサスペンションの連動制御が不可欠です。',
        task:
          '空力ボディから細部パーツまで3Dモデリングを行い、レンダリング時間を抑えながら高品質な走行アニメーション映像を制作すること。',
        action:
          'Blenderで車体・ライト・ホイールを造形し、メタリック塗装と反射ガラスシェーダ、HDRI＋スポット照明を設計。車輪回転とサスペンション挙動をリギングしCyclesエンジンで最適化描画しました。',
        result:
          '複数アングルの高精細レンダーと滑らかな加速アニメーションを完成させ、3次元空間設計とビジュアル表現への高いこだわりを形にしました。',
      },
    },
  },
]

export const PROJECTS = RAW_PROJECTS.map((proj) => {
  const dive = PROJECT_DEEP_DIVES[proj.id]
  return {
    ...proj,
    en: {
      ...proj.en,
      deepDive: dive ? dive.en : null,
    },
    jp: {
      ...proj.jp,
      deepDive: dive ? dive.jp : null,
    },
  }
})

export function filterProjects(projects, { category = 'all', tag = null, query = '', lang = 'en' } = {}) {
  const cleanQuery = String(query || '').trim().toLowerCase()
  return projects.filter((p) => {
    if (category && category !== 'all' && p.category !== category) return false
    if (tag && !p.tags.some((t) => t.toLowerCase() === tag.toLowerCase())) return false
    if (!cleanQuery) return true

    const localeBlock = p[lang === 'jp' ? 'jp' : 'en'] || p.en
    const haystack = [
      p.id,
      p.period,
      p.metric.value,
      p.metric.unit.en,
      p.metric.unit.jp,
      ...p.tags,
      localeBlock.title,
      localeBlock.subtitle,
      localeBlock.star.situation,
      localeBlock.star.task,
      localeBlock.star.action,
      localeBlock.star.result,
    ]
      .join(' ')
      .toLowerCase()

    return haystack.includes(cleanQuery)
  })
}
