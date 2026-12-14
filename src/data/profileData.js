export const PROFILE = {
  name: 'Hardik Chemburkar',
  katakana: 'ハーディク・チェンブルカル',
  email: 'hardikchemburkar@gmail.com',
  phone: '+91 77386 67977',
  portfolioUrl: 'https://hardikchemburkar.com',
  githubUrl: 'https://github.com/HardikChemburkar2402',
  linkedinUrl: 'https://www.linkedin.com/in/hardik-chemburkar/',
  huggingfaceUrl: 'https://huggingface.co/hxrdik24/nn-sentiment-analysis',
  kaggleUrl: 'https://www.kaggle.com/hardikchemburkar',
  photo: 'assets/hardik-photo.png',
  japanBg: 'assets/japan-studio-bg.jpg',
  en: {
    roleHeadline: 'AI / ML Engineer · Data Scientist · Data Analyst',
    heroThesis:
      'I build production-minded machine learning systems—from offline Coral TPU edge vision and 490K-paper RAG engines to decision-grade BI dashboards that move real business metrics.',
    subThesis:
      'M.S. in Data Science (University of Arizona, 3.88 GPA) & B.Tech in AI/ML (9.47 GPA). Ready to relocate from Mumbai to Japan with full ownership across messy raw data, model architecture, and clear stakeholder communication.',
    location: 'Mumbai, India (Relocating to Japan)',
  },
  jp: {
    roleHeadline: 'AI・機械学習エンジニア ／ データサイエンティスト ／ データアナリスト',
    heroThesis:
      'エッジAI（Coral TPU完全オフライン推論）から49万件規模の論文RAG検索基盤、意思決定に直結するBIダッシュボードまで、現場で確実に稼働するAI・データ基盤を一気通貫で構築します。',
    subThesis:
      '米国アリゾナ大学大学院データサイエンス修士（GPA 3.88/4.0）・AI/ML工学士（GPA 9.47/10.0）。インド・ムンバイ在住、就労ビザ（CoE）発給後すぐの渡日・入社が可能です。',
    location: 'インド・ムンバイ在住（日本への転居・赴任準備完了）',
  },
}

export const HERO_METRICS = [
  {
    value: '490,482',
    sfx: { en: 'MAX SCALE!!', jp: '圧倒的規模!!' },
    en: { unit: 'Papers Indexed in RAG', detail: '10 GB BioBERT ChromaDB · 92%+ cosine similarity' },
    jp: { unit: '論文RAG検索基盤構築', detail: '10GB BioBERTベクトルDB・類似度92%超' },
  },
  {
    value: '~90%',
    sfx: { en: 'ZERO CLOUD!', jp: '完全オフライン!' },
    en: { unit: 'Offline Edge-AI Accuracy', detail: 'Quantized TFLite CNN on Google Coral TPU (35% → 82%+ field jump)' },
    jp: { unit: 'エッジAI検証精度', detail: 'Coral TPUオフライン推論・現場検出率35%→82%改善' },
  },
  {
    value: '0.85',
    sfx: { en: 'BENCHMARK!', jp: 'コンペ実績!' },
    en: { unit: 'CodaBench Micro-F1', detail: 'Scratch Keras CNN/RNN on 3,110 unseen 7-label test dialogues' },
    jp: { unit: 'CodaBench Micro-F1', detail: '未学習対話3,110件・7ラベル感情分類コンペ実績' },
  },
  {
    value: '3',
    sfx: { en: '2× 1ST AUTHOR!', jp: '筆頭著者2本!' },
    en: { unit: 'Peer-Reviewed Papers', detail: 'First author on 2 Edge-AI agriculture papers + OCI 2025 Certified' },
    jp: { unit: '査読付き論文出版', detail: 'うち筆頭著者2本（エッジAI農業）・OCI 2025認定資格保有' },
  },
]

export const JAPAN_READINESS = {
  en: {
    relocation: 'Mumbai, India → Ready to Relocate to Japan (On-site / Hybrid)',
    startWindow: 'Immediate / Upon CoE (Visa) Issuance — Flexible to Sponsor Timeline',
    visa: 'Requires Work Visa Sponsorship (Engineer / Specialist in Humanities / Int’l Services)',
    languages: 'English: Business Fluent · Japanese: Daily Conversation (Basic · Hiragana/Katakana Certified · Preparing for JLPT N4)',
  },
  jp: {
    tableTitle: '採用担当者様へ — 基本情報・職務要約（10秒サマリー）',
    rows: [
      { label: '氏名', value: 'Hardik Chemburkar（ハーディク・チェンブルカル）' },
      { label: '最終学歴', value: '米国アリゾナ大学大学院 データサイエンス修士（2026年5月修了・GPA 3.88 / 4.0）' },
      { label: '志望職種', value: 'AI・機械学習エンジニア ／ データサイエンティスト ／ データアナリスト' },
      { label: '中核技術', value: 'Python, SQL, R, TensorFlow / TFLite (Coral TPU), PyTorch, RAG / BioBERT, Docker, BI (Tableau / Power BI / Quarto)' },
      {
        label: '語学力',
        value: '英語：ビジネスレベル（実務・論文執筆可） ／ 日本語：日常会話（基礎レベル・ひらがな／カタカナ修了・2027年2月 NAT-TEST 4Q／JLPT N4受験予定 ※実務は英語中心、日本語は毎日継続学習中）',
      },
      {
        label: 'ビザ・入社可能時期',
        value: '就労ビザサポート希望（技術・人文知識・国際業務） ／ CoE（在留資格認定証明書）発給後、即日入社可能（企業様のご都合に柔軟に対応いたします）',
      },
      {
        label: '強み・協調性',
        value: '3〜6名規模の多国籍開発チーム牽引経験、非技術部門へ分かりやすく伝える可視化力、オフライン制約やゼロ誤差要件をやり抜く現場実装力',
      },
    ],
  },
}

export const TECHNICAL_PILLARS = [
  {
    id: 'ml-edge',
    en: {
      title: 'Machine Learning, Deep Learning & Edge AI',
      focus: 'End-to-end training, quantization, and zero-cloud hardware deployment',
    },
    jp: {
      title: '機械学習・深層学習・エッジAI実装',
      focus: 'モデル設計から量子化・Coral TPUオフライン実装まで一貫対応',
    },
    skills: [
      { name: 'Python', projects: 14 },
      { name: 'TensorFlow / Keras', projects: 5 },
      { name: 'TensorFlow Lite (Quantization)', projects: 2 },
      { name: 'Google Coral TPU', projects: 1 },
      { name: 'PyTorch', projects: 2 },
      { name: 'scikit-learn / XGBoost', projects: 8 },
      { name: 'OpenCV (RGB + Thermal)', projects: 4 },
      { name: 'SHAP Explainability', projects: 2 },
    ],
  },
  {
    id: 'nlp-rag',
    en: {
      title: 'LLMs, NLP & Semantic RAG Pipelines',
      focus: 'Domain embeddings, vector search at 490K-doc scale, and multi-backend generation',
    },
    jp: {
      title: '大規模言語モデル（LLM）・自然言語処理・RAG基盤',
      focus: '49万件規模のベクトル検索基盤・マルチLLM推論ルーティング構築',
    },
    skills: [
      { name: 'Hugging Face Transformers', projects: 4 },
      { name: 'BioBERT / BART Embeddings', projects: 2 },
      { name: 'ChromaDB Vector Store', projects: 1 },
      { name: 'RAG (Vertex AI · Gemini · Ollama)', projects: 1 },
      { name: 'BERTopic Modeling', projects: 1 },
      { name: 'TF-IDF & Statistical NLP', projects: 3 },
      { name: 'Custom CNN / RNN Text Models', projects: 2 },
    ],
  },
  {
    id: 'analytics-bi',
    en: {
      title: 'Data Science, Statistical Modeling & BI',
      focus: 'Turning 100K+ messy operational logs into profit-calibrated decisions',
    },
    jp: {
      title: 'データサイエンス・統計解析・BI可視化',
      focus: '18万件超の実データクレンジングから収益直結の意思決定ダッシュボード構築',
    },
    skills: [
      { name: 'SQL (PostgreSQL · MySQL · Oracle)', projects: 6 },
      { name: 'R (dplyr · ggplot2 · lubridate · Shiny)', projects: 3 },
      { name: 'pandas & NumPy', projects: 12 },
      { name: 'Quarto & Streamlit Apps', projects: 3 },
      { name: 'Tableau & Power BI', projects: 4 },
      { name: 'Matplotlib · Seaborn · Plotly', projects: 9 },
      { name: 'Profit-Threshold & Cohort Analytics', projects: 3 },
    ],
  },
  {
    id: 'data-eng',
    en: {
      title: 'Data Engineering, Cloud & Full-Stack Delivery',
      focus: 'Containerized pipelines, offline-first apps, and Oracle Cloud ML lifecycle',
    },
    jp: {
      title: 'データエンジニアリング・クラウド・Web実装',
      focus: 'DockerコンテナETL・オフライン対応PWA・OCIクラウドML基盤',
    },
    skills: [
      { name: 'Docker & Docker Compose', projects: 3 },
      { name: 'FastAPI & Flask REST APIs', projects: 3 },
      { name: 'OpenSearch & MongoDB', projects: 2 },
      { name: 'Oracle Cloud (OCI Data Science)', projects: 1 },
      { name: 'Next.js 15 & TypeScript', projects: 1 },
      { name: 'Prisma & IndexedDB Offline Sync', projects: 1 },
      { name: 'Git / GitHub & Linux (Ubuntu)', projects: 16 },
    ],
  },
]

export const SOFT_SKILLS = [
  {
    id: 'team-leadership',
    metric: '3- & 6-Person Teams',
    en: {
      title: 'Cross-Functional Team Coordination & Harmony',
      description:
        'Aligned AI, backend, and frontend workstreams across time zones—managing Git workflows, milestone reviews, and faculty/client checkpoints on schedule.',
      proof: 'Led 3-person Edge-AI (HydroTek) & MS Capstone (DHLitSearch) teams; coordinated 6-person Tucson Crime analytics team.',
    },
    jp: {
      title: 'チーム協調性とプロジェクト推進力（和と責任感）',
      description:
        'AI・バックエンド・フロントエンドの役割分担やGit運用を整え、異なる専門メンバーと歩調を合わせて納期通りに成果物を完遂します。',
      proof: '実績：HydroTekエッジAI（3名）、修士総括研究（3名）、ツーソン市犯罪分析（6名）のチーム連携を主導。CAPM®プロジェクト管理修了。',
    },
  },
  {
    id: 'storytelling',
    metric: '-0.86 & +$46.1K',
    en: {
      title: 'Stakeholder-First Business & Visual Storytelling',
      description:
        'Never stop at ROC-AUC or RMSE—I translate model outputs into profit thresholds, loss cliffs, and interactive dashboards non-technical leaders act on.',
      proof: 'Tied churn model threshold (0.29) to +$46,150 test profit lift and exposed a 20% retail discount loss cliff across 9,994 orders.',
    },
    jp: {
      title: '非技術部門へ伝わる課題構造化・データストーリーテリング',
      description:
        '精度指標だけで終わらせず、「利益最大化のための閾値設計」や「赤字原因の特定」など、経営・現場が即判断できる言葉と可視化へ翻訳します。',
      proof: '実績：解約予測モデルを利益基準（閾値0.29）へ最適化し+$46,150の利益改善を試算、小売9,994件から20%超割引の赤字法則を特定。',
    },
  },
  {
    id: 'ownership',
    metric: '100% Offline & 0 Float Error',
    en: {
      title: 'Pragmatic Engineering Under Real Field Constraints',
      description:
        'Design for worst-case operating environments—whether greenhouses without Wi-Fi or live sports venues requiring deterministic zero-error scoring.',
      proof: 'Shipped zero-cloud quantized TFLite on Coral TPU and isomorphic integer milli-point scoring with Chromebook offline sync.',
    },
    jp: {
      title: '現場制約を乗り越える堅牢な実装力・品質へのこだわり',
      description:
        '通信環境のない農場や、1ミリの計算誤差も許されない競技会場など、現場の最悪条件を想定したオフライン設計とテスト徹底を重視します。',
      proof: '実績：クラウド不要のCoral TPUエッジ推論システム構築、および整数ミリポイント演算＋Vitest検証によるゼロ誤差採点基盤の設計。',
    },
  },
  {
    id: 'communication',
    metric: 'Best Board Director',
    en: {
      title: 'Clear Communication & Continuous Cultural Learning',
      description:
        'Experienced communicator and published researcher actively investing in Japanese language study and PMI project management frameworks.',
      proof: 'Awarded Best Board of Director (Rotaract Club of TCET); 2× First-Author Researcher; Yoisho Hiragana/Katakana Certified & preparing for JLPT N4.',
    },
    jp: {
      title: '丁寧な情報発信力と継続的な自己研鑽（日本語・異文化適応）',
      description:
        '広報責任者としての発信分析経験と査読論文執筆で培った論理的な文書力を持ち、日本での長期活躍に向けて日本語学習を毎日継続しています。',
      proof: '実績：TCETローターアクトクラブ最優秀理事賞受賞、査読論文3本（筆頭2本）、ひらがな・カタカナ修了証取得、JLPT N4合格へ向け学習中。',
    },
  },
]

export const COMPETITIONS = [
  {
    id: 'codabench-nn',
    period: 'Spring 2025',
    metric: { value: '0.85', label: { en: 'Micro-F1 on 3,110 Unseen Dialogues', jp: '未学習対話3,110件でのMicro-F1' } },
    links: {
      github: 'https://github.com/HardikChemburkar2402/Neural-Network---INFO-557',
      huggingface: 'https://huggingface.co/hxrdik24/nn-sentiment-analysis',
    },
    en: {
      badge: 'Graduate Deep Learning Competition · CodaBench #6936',
      title: 'Multi-Label Conversational Sentiment Neural Network Competition',
      org: 'University of Arizona — INFO 557 (Neural Networks)',
      summary:
        'Competed in a class-wide graduate CodaBench benchmark requiring 7-label simultaneous emotion/sentiment prediction across noisy multi-turn dialogues without relying on opaque pretrained APIs.',
      highlights: [
        'Engineered full custom tokenization, vocabulary building, and sequence-padding pipeline over 6,260+ training dialogues.',
        'Designed, tuned, and benchmarked custom 1D-CNN and bidirectional RNN architectures from scratch in Keras across macro/micro thresholds.',
        'Achieved 0.85 Micro-F1 on 3,110 held-out test dialogues and published reproducible weights + tokenizer on Hugging Face Hub.',
      ],
    },
    jp: {
      badge: '大学院深層学習コンペティション · CodaBench #6936',
      title: 'マルチラベル対話感情分類ニューラルネットワーク・コンペティション',
      org: 'アリゾナ大学大学院 — INFO 557（ニューラルネットワーク）',
      summary:
        '複数ターンの対話テキストから7種類の感情ラベルを同時予測する大学院CodaBenchコンペに参加。外部APIに頼らずゼロから深層学習モデルを設計・最適化しました。',
      highlights: [
        '6,260件以上の対話データに対するトークン化・語彙辞書構築・系列パディング前処理パイプラインを独自実装。',
        'Kerasを用いて1D-CNNおよびRNNアーキテクチャをスクラッチ設計し、ハイパーパラメータとクラス別閾値を徹底検証。',
        '未学習テスト対話3,110件に対して 0.85 Micro-F1 を達成し、Hugging Face Hubにて重みとトークナイザを公開。',
      ],
    },
  },
  {
    id: 'stat-nlp-comp',
    period: 'Spring 2025',
    metric: { value: '4.0 / A', label: { en: 'Precision · Recall · F1 Benchmark', jp: '適合率・再現率・F1総合評価 A取得' } },
    links: {
      github: 'https://github.com/HardikChemburkar2402/INFO-555---Applied-NLP-',
      huggingface: null,
    },
    en: {
      badge: 'Graduate Statistical NLP Evaluation Benchmark',
      title: 'Statistical NLP Text Classification & Ensemble Competition',
      org: 'University of Arizona — Graduate Statistical & Applied NLP',
      summary:
        'Competed in a rigorous statistical NLP classification benchmark evaluating hand-engineered lexical/statistical representations and ensemble classifiers on held-out large text corpora.',
      highlights: [
        'Built reproducible text normalization, n-gram TF-IDF feature matrices, and sequence-labeling pipelines from first principles.',
        'Compared linear, margin-based, and ensemble classifiers with systematic bias-variance tuning driven by class-level error matrices.',
        'Optimized balanced Precision, Recall, and F1 on unseen evaluation splits while delivering reproducible pytest-verified codebases.',
      ],
    },
    jp: {
      badge: '大学院統計的自然言語処理ベンチマーク競技',
      title: '統計的NLPテキスト分類・アンサンブル最適化コンペティション',
      org: 'アリゾナ大学大学院 — 統計・応用自然言語処理課程',
      summary:
        '大規模テキストコーパスを対象に、ブラックボックスに頼らない特徴量設計とアンサンブル分類器の汎化性能を競う大学院NLP評価ベンチマークに参加。',
      highlights: [
        'テキスト正規化、高次元NグラムTF-IDF特徴抽出、系列ラベリング処理を一貫した再現可能パイプラインとして構築。',
        '複数アンサンブル手法のバイアス・バリアンス比較と誤分類エラー分析に基づき特徴量重み付けを反復改善。',
        '未学習評価データでのクラス別Precision・Recall・F1をバランス良く向上させ、自動テスト検証済みの高品質コードで最高評価（A）を獲得。',
      ],
    },
  },
]

export const EXPERIENCE = [
  {
    id: 'hydrotek',
    period: 'Jan 2023 – Mar 2024',
    metric: '35% → 82% Field Detection · ~90% Val Accuracy',
    en: {
      role: 'Artificial Intelligence Intern',
      org: 'HydroTek Farm LLC',
      location: 'Overland Park, KS, USA (Remote)',
      type: 'Industry Internship · 1 yr 3 mos',
      bullets: [
        'Curated and hand-labeled large-scale hydroponic crop sensor and image datasets, building a TensorFlow/Keras CNN reaching ~90% validation accuracy (boosting early pest detection from 35% to 82%).',
        'Converted and quantized weights into TensorFlow Lite for 100% offline inference on Google Coral TPU edge hardware with zero cloud dependency.',
        'Engineered dual-modality OpenCV pipelines (RGB + thermal camera feeds), a Flask REST API, and an Ionic/Angular web & mobile live-alert dashboard while coordinating a 3-person cross-functional intern team on schedule.',
      ],
    },
    jp: {
      role: 'AIエンジニア・インターン（Artificial Intelligence Intern）',
      org: 'HydroTek Farm LLC',
      location: '米国カンザス州（リモート勤務）',
      type: '実務インターンシップ（1年3ヶ月）',
      bullets: [
        '水耕栽培農場のセンサーおよび作物画像データを収集・クレンジング・ラベリングし、TensorFlow/Kerasによる害虫検知CNNを構築（検証精度約90%、初期検出精度を35%から82%へ大幅改善）。',
        'TensorFlow Liteへのモデル変換と重み量子化を実施し、Google Coral TPUエッジデバイス上でクラウド通信不要（完全オフライン）のリアルタイム推論を実現。',
        'RGB＋サーマル（熱画像）2系統のOpenCV映像処理、Flask REST API、Ionic/Angular製Web・モバイル監視ダッシュボードを構築。3名チーム（AI・バックエンド・フロントエンド）の連携を主導し納期通り完遂。',
      ],
    },
  },
  {
    id: 'sparks',
    period: 'Dec 2022 – Jan 2023',
    metric: 'R² = 0.88 Test Model · 5 Case Studies',
    en: {
      role: 'Data Science & Business Analytics Intern',
      org: 'The Sparks Foundation',
      location: 'Remote (GRIP Program)',
      type: 'Analytics Internship',
      bullets: [
        'Delivered 5 end-to-end analytics case studies across 4 domains (education, retail, sports, clustering) in Python (pandas, scikit-learn).',
        'Trained and validated a student exam score regression model achieving R² = 0.88 (95% train / 88% test) verified via MAE and RMSE.',
        'Profiled a 9,994-record retail superstore dataset ($2.3M revenue) and IPL sports datasets, translating statistical findings into clear stakeholder visuals.',
      ],
    },
    jp: {
      role: 'データサイエンス＆ビジネスアナリティクス・インターン',
      org: 'The Sparks Foundation',
      location: 'リモート（GRIPプログラム）',
      type: '実務インターンシップ',
      bullets: [
        'Python（pandas, scikit-learn）を用い、教育・小売・スポーツ・クラスタリングの4領域にわたり計5件の分析ケーススタディを完遂。',
        '学生試験スコア予測モデルを構築し、MAE・RMSEによる厳密な検証のもと決定係数 R² = 0.88（テスト精度88%）を達成。',
        '米国小売9,994件の取引データ（売上230万ドル）における割引率と利益率の相関分析など、非技術者向けの戦略レポートを作成。',
      ],
    },
  },
  {
    id: 'rotaract',
    period: 'Jun 2021 – Nov 2022',
    metric: 'Best Board of Director Award',
    en: {
      role: 'Joint Director — Digital Communications (Engagement Analysis & Strategy)',
      org: 'Rotaract Club of TCET',
      location: 'Mumbai, India',
      type: 'Leadership & Operations · 1 yr 6 mos',
      bullets: [
        'Analyzed audience engagement and campaign reach metrics to optimize event promotion strategies across student and community initiatives.',
        'Coordinated cross-team communication schedules and earned the Best Board of Director recognition for execution reliability.',
      ],
    },
    jp: {
      role: 'デジタル広報共同ディレクター（エンゲージメント分析・広報戦略）',
      org: 'Rotaract Club of TCET',
      location: 'インド・ムンバイ',
      type: '組織運営・リーダーシップ経験（1年6ヶ月）',
      bullets: [
        'イベント広報のリーチ数・エンゲージメント指標を定量分析し、プロモーション施策を継続改善。',
        '複数部門との広報スケジュール調整を主導し、高い推進力が評価され「最優秀理事賞（Best Board of Director）」を受賞。',
      ],
    },
  },
]

export const GRADUATE_RESEARCH = [
  {
    id: 'ua-grad-research',
    period: 'Aug 2024 – May 2026',
    metric: '490,482 Papers · 181,688 Crime Logs · 0.85 Micro-F1',
    en: {
      role: 'Graduate Data Science Researcher & Capstone Lead (M.S. Coursework & Capstone)',
      org: 'University of Arizona',
      location: 'Tucson, AZ, USA',
      note: 'Academic Research & Graduate Project Work (Non-employment classification aligned with Japanese Shokumu Keirekisho standards)',
      bullets: [
        'Led a 3-person MS Capstone team under Dr. Xiao Hu to build DHLitSearch: ingested 490,482 OpenAlex papers into a 10 GB BioBERT ChromaDB vector store with multi-backend RAG (Vertex AI, Gemini, Ollama, BART) and BERTopic.',
        'Cleaned and standardized 181,688 Tucson PD crime records (2018–2024) in R and coordinated a 6-person team via Git to publish an interactive Quarto public-safety dashboard.',
        'Achieved 0.85 Micro-F1 on 3,110 unseen dialogues in the INFO 557 CodaBench competition and packaged public Keras model weights to Hugging Face Hub.',
      ],
    },
    jp: {
      role: '大学院データサイエンス研究・キャップストーン代表（修士研究・プロジェクト実績）',
      org: 'University of Arizona（アリゾナ大学大学院）',
      location: '米国アリゾナ州ツーソン',
      note: '※日本の職務経歴書基準に準拠し、正社員職歴ではなく「大学院研究・プロジェクト実績」として明確に区分しています。',
      bullets: [
        '修士総括研究（Dr. Xiao Hu指導・3名チーム代表）として「DHLitSearch」を開発。490,482件の論文を収集・重複排除し、10GB BioBERT ChromaDBとマルチLLM対応RAG検索Webアプリを構築。',
        'ツーソン市警察の犯罪記録181,688件（2018〜2024年）をR言語で構造化し、6名チームのGit共同開発を調整してQuarto対話型ダッシュボードを公開。',
        'CodaBench対話感情分類コンペにて未学習3,110件に対し 0.85 Micro-F1 を達成し、Hugging Face Hubに再現可能なモデルを公開。',
      ],
    },
  },
]

export const EDUCATION = [
  {
    period: 'Aug 2024 – May 2026',
    gpa: '3.88 / 4.0',
    en: {
      degree: 'Master of Science (M.S.) in Data Science',
      school: 'University of Arizona · Tucson, AZ, USA',
      details: 'Coursework: Data Mining, Data Analysis & Visualization, SQL/NoSQL Databases, Neural Networks, Applied NLP, Statistical NLP, Business Intelligence, Data Ethics, Capstone.',
    },
    jp: {
      degree: 'データサイエンス修士（M.S. in Data Science）',
      school: '米国アリゾナ大学大学院（University of Arizona）',
      details: '主要履修：データマイニング、データ可視化、SQL/NoSQLデータベース、ニューラルネットワーク、応用・統計的自然言語処理、BI、データ倫理。',
    },
  },
  {
    period: 'Aug 2020 – May 2024',
    gpa: '9.47 / 10.0',
    en: {
      degree: 'Bachelor of Technology (B.Tech) in Artificial Intelligence & Machine Learning',
      school: 'Thakur College of Engineering & Technology (TCET) · Mumbai, India',
      details: 'Award: Best Board of Director, Rotaract Club of TCET. Coursework: Statistics, DBMS, Big Data Analytics, Reinforcement Learning, TensorFlow & PyTorch.',
    },
    jp: {
      degree: '人工知能・機械学習工学士（B.Tech in AI & Machine Learning）',
      school: 'Thakur College of Engineering & Technology（インド・ムンバイ）',
      details: '受賞：ローターアクトクラブ最優秀理事賞。主要履修：統計学、DBMS、ビッグデータ解析、強化学習、TensorFlow・PyTorch。',
    },
  },
]

export const OCI_SPOTLIGHT = {
  badgeImage: 'assets/OCI25DSOCP.png',
  issued: 'Oct 2025 – Oct 2027',
  verifyUrl:
    'https://catalog-education.oracle.com/pls/certview/sharebadge?id=3ACFAD8DA530CA3B950CB7F917681CB75280414D36DE8019185605DF1C1F9CBD',
  en: {
    title: 'Oracle Cloud Infrastructure 2025 Certified Data Science Professional',
    issuer: 'Oracle University · Official Verified Credential',
    description:
      'Validates end-to-end cloud ML lifecycle mastery on OCI: workspace architecture, feature stores, model training, evaluation, MLOps deployment, and enterprise governance.',
    cta: 'Verify Official Oracle Credential',
  },
  jp: {
    title: 'Oracle Cloud Infrastructure 2025 認定データサイエンス・プロフェッショナル',
    issuer: 'Oracle University 公式認定バッジ（有効期限：2027年10月）',
    description:
      'OCIクラウド上での機械学習ライフサイクル全体（データ基盤設計、特徴量管理、モデル学習・評価、MLOps本番デプロイ、ガバナンス）の実践スキルを証明する公式資格です。',
    cta: 'Oracle公式認定ページで証明書を確認',
  },
}

export const CERTIFICATIONS = [
  {
    when: 'Nov 2026',
    issuer: 'Yoisho Academy',
    url: null,
    en: 'Hiragana & Katakana Course Completion Certificate (Japanese Script Foundation)',
    jp: '日本語ひらがな・カタカナ課程修了証（Yoisho Academy）',
  },
  {
    when: 'Jul 2026',
    issuer: 'Pearson / Coursera',
    url: 'https://www.coursera.org/account/accomplishments/verify/LLJPMV46URPP',
    en: 'Certified Associate in Project Management (CAPM)® Exam Prep — Units 1 & 2',
    jp: 'PMI認定プロジェクトマネジメント（CAPM®）準備課程 Unit 1 & 2 修了',
  },
  {
    when: 'Jan – Jun 2026',
    issuer: 'IBM / Coursera',
    url: 'https://www.coursera.org/account/accomplishments/records/E8JLGTCFC2SI',
    en: 'Introduction to Data Analytics & Excel Basics for Data Analysis',
    jp: 'IBM データアナリティクス入門 ＆ データ分析のためのExcel基礎 修了',
  },
  {
    when: 'Sep 2025',
    issuer: 'Deloitte Australia (Forage)',
    url: 'https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_68b2d30a3742e611c4d076d6_1757086723772_completion_certificate.pdf',
    en: 'Deloitte Australia Data Analytics & Technology Job Simulations (Tableau & Engineering)',
    jp: 'デロイト・オーストラリア データ分析＆テクノロジー実務シミュレーション修了',
  },
  {
    when: 'Jun 2025',
    issuer: 'University of Michigan',
    url: 'https://www.coursera.org/account/accomplishments/records/EPF9Y61AUPD0',
    en: 'Foundations of Sports Analytics: Data, Representation, and Models in Sports',
    jp: 'ミシガン大学 スポーツアナリティクス基礎（データモデリング・回帰分析）',
  },
  {
    when: 'May 2021',
    issuer: 'IIT Bombay',
    url: 'https://drive.google.com/file/d/1lYtD5z8n17dSPH0n4k_6NHZzW-GyE0Zl/view?usp=sharing',
    en: 'Linux Fundamentals — Spoken Tutorial Project, IIT Bombay',
    jp: 'インド工科大学ボンベイ校（IIT Bombay）Linux基礎認定',
  },
]

export const PUBLICATIONS = [
  {
    year: '2024',
    firstAuthor: true,
    en: {
      title: 'Hydroponics by Using Edge Devices',
      citation: 'Chemburkar, H., Bhonde, S., Lathi, S., & Prakash, M. — Proceedings of Multicon-W 2024 (IC-ICN), TCET, Mumbai.',
      badge: 'First Author · Edge AI Hardware',
    },
    jp: {
      title: 'Hydroponics by Using Edge Devices（エッジデバイスを用いた水耕栽培監視システム）',
      citation: 'Chemburkar, H.（筆頭著者）他 — Multicon-W 2024 (IC-ICN) 国際会議論文集, TCET Mumbai.',
      badge: '筆頭著者 · エッジAI農業',
    },
  },
  {
    year: '2023',
    firstAuthor: true,
    en: {
      title: 'Hydrotrophic Agriculture: Scope and Limitations',
      citation: 'Chemburkar, H., Bhonde, S., Lathi, S., & Prakash, M. — Proceedings of Multicon-W 2023 (IC-ICN), TCET, Mumbai.',
      badge: 'First Author · Smart Agriculture',
    },
    jp: {
      title: 'Hydrotrophic Agriculture: Scope and Limitations（水耕農業の適用範囲と技術的課題）',
      citation: 'Chemburkar, H.（筆頭著者）他 — Multicon-W 2023 (IC-ICN) 論文集, TCET Mumbai.',
      badge: '筆頭著者 · スマート農業調査',
    },
  },
  {
    year: '2024',
    firstAuthor: false,
    en: {
      title: 'AI Based Pedagogies for Teaching Learning in Engineering Education',
      citation: 'Patil, M., Lathi, S., Chemburkar, H., & Khandare, A. — ISTE Journal of Technical Education, Vol. 47, Issue 4 (Dec 2024).',
      badge: 'Journal Publication · ISTE Vol. 47(4)',
    },
    jp: {
      title: 'AI Based Pedagogies for Teaching Learning in Engineering Education（工学教育におけるAI活用教授法）',
      citation: 'Patil, M., Lathi, S., Chemburkar, H., & Khandare, A. — インド技術教育学会誌（ISTE Journal）47巻4号.',
      badge: '学術誌掲載 · ISTE 47(4)',
    },
  },
]

export const RESUMES = [
  {
    id: 'en-resume',
    status: 'ready',
    file: 'resumes/Hardik_Chemburkar_Resume.pdf',
    downloadName: 'Hardik_Chemburkar_Resume.pdf',
    en: {
      label: 'English Resume (AI / ML Engineer — PDF)',
      note: '1-Page Tailored AI, ML & Data Resume · Instant Download',
    },
    jp: {
      label: '英文レジュメ（AI / ML Engineer — PDF）',
      note: '1ページAI・ML・データ職種特化版・即時ダウンロード',
    },
  },
  {
    id: 'shokumu-jp',
    status: 'ready',
    file: 'resumes/Hardik_Chemburkar_Resume_Shokumu_Keirekisho.pdf',
    downloadName: 'Hardik_Chemburkar_Shokumu_Keirekisho.pdf',
    en: {
      label: 'Japanese Shokumu Keirekisho (職務経歴書 — PDF)',
      note: '2-Page Detailed Japanese STAR Career History · Instant Download',
    },
    jp: {
      label: '職務経歴書（日本語 STAR詳細版 — PDF）',
      note: '2ページ詳細版（実績・技術一覧・自己PR）・即時ダウンロード',
    },
  },
  {
    id: 'rirekisho-jp',
    status: 'ready',
    file: 'resumes/Hardik_Chemburkar_Resume_Rirekisho.pdf',
    downloadName: 'Hardik_Chemburkar_Rirekisho.pdf',
    en: {
      label: 'Japanese Rirekisho (履歴書 — JIS Format PDF)',
      note: '2-Page Standard Japanese Resume with Photo · Instant Download',
    },
    jp: {
      label: '履歴書（JIS規格・顔写真付き — PDF）',
      note: '2ページ標準様式（学歴・職歴・資格・志望動機）・即時ダウンロード',
    },
  },
]

export const CONTACT_CONFIG = {
  email: 'hardikchemburkar@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/hardik-chemburkar/',
  githubUrl: 'https://github.com/HardikChemburkar2402',
  kaggleUrl: 'https://www.kaggle.com/hardikchemburkar',
  calendarBookingUrl: '',
  lineContactUrl: 'https://line.me/ti/p/XCU7x58v4t',
  lineQrImage: 'assets/line-qr.png',
  jstWindows: [
    {
      id: 'morning-jst',
      labelEn: '12:30 – 15:00 JST (09:00 – 11:30 IST)',
      labelJp: '日本時間 12:30〜15:00（インド時間 09:00〜11:30）',
    },
    {
      id: 'afternoon-jst',
      labelEn: '15:00 – 18:00 JST (11:30 – 14:30 IST)',
      labelJp: '日本時間 15:00〜18:00（インド時間 11:30〜14:30）',
    },
    {
      id: 'evening-jst',
      labelEn: '18:00 – 21:00 JST (14:30 – 17:30 IST)',
      labelJp: '日本時間 18:00〜21:00（インド時間 14:30〜17:30）',
    },
  ],
  templates: {
    en: {
      subject: 'Interview / Role Opportunity in Japan — Hardik Chemburkar',
      body: `Hi Hardik,\n\nI reviewed your AI / Data Science portfolio and would love to connect regarding an open role on our team in Japan.\n\nCompany & Role:\nPreferred 15-min Google Meet time (JST):\n\nBest regards,`,
    },
    jp: {
      subject: '【カジュアル面談・選考のご案内】Hardik Chemburkar様（ポートフォリオ拝見）',
      body: `ハーディク・チェンブルカル様\n\nポートフォリオサイトを拝見し、ぜひ弊社のAI・データ関連ポジションについてカジュアル面談（Google Meet・英語または通訳同席）のお時間をいただきたくご連絡いたしました。\n\n・会社名／ポジション名：\n・ご希望日時（日本時間 JST）：\n\nよろしくお願いいたします。`,
    },
  },
}
