export const PROJECT_DEEP_DIVES = {
  dhlit: {
    en: {
      overview:
        'As Capstone Team Lead of a 3-member M.S. Data Science research team mentored by Dr. Xiao Hu at the University of Arizona, I architected DHLitSearch to eliminate the multi-week manual bottleneck of screening 5,000–10,000 biomedical and digital-health abstracts. Rather than building a fragile toy wrapper over a single API, I owned the end-to-end data ingestion, deduplication, biomedical vector indexing, and multi-provider RAG routing layers.',
      architecture:
        '1) Ingestion & Checkpointing (`src/ingestion/openalex_fetch.py`): Cursor-paginated OpenAlex API collector with disk-persisted JSON checkpoints to survive network drops across 490,482 scholarly records.\n2) Hygiene & Deduplication (`deduplicate.py`, `preprocess.py`): Normalized DOI canonical keys plus normalized title/abstract collision checks to purge malformed or duplicate entries prior to GPU embedding.\n3) Biomedical Vector Store (`biobert_embed.py`, `chromadb_store.py`): Encoded title + abstract payloads into 768-dimensional dense vectors using BioBERT (`dmis-lab/biobert-v1.1`) stored in a persistent ~10 GB ChromaDB HNSW collection.\n4) Multi-Backend RAG & Thematic Discovery (`rag_pipeline.py`, `bertopic_modeling.py`, `streamlit_app.py`): Built an abstraction router cascading across Vertex AI, Gemini API, local Ollama models, and an offline BART extractive/abstractive summarizer fallback, paired with unsupervised BERTopic clustering inside a researcher-friendly Streamlit UI.',
      challenges: [
        'API Scale & Fault Recovery: Pulling nearly half a million metadata records hits rate limits and transient timeouts; solved via idempotent cursor checkpointing and batched parquet/JSON staging so ingestion could resume without re-fetching.',
        'Domain Vocabulary Mismatch: Generic sentence-transformers conflated clinical terms (e.g., mHealth adherence vs. general mobile usage); switching to 768-dim BioBERT embeddings raised top-hit semantic alignment above 92% cosine similarity.',
        'LLM Cost, Privacy & Outage Resilience: Academic teams cannot depend on a single paid cloud LLM; designed a unified `llm_interface.py` contract supporting cloud (Vertex AI / Gemini), air-gapped local inference (Ollama), and deterministic BART summarization fallback.',
      ],
      impactMetrics: [
        { value: '490,482', label: 'Papers Ingested & Deduplicated' },
        { value: '10 GB', label: '768-Dim BioBERT ChromaDB Index' },
        { value: '92%+', label: 'Top-Hit Cosine Similarity' },
        { value: '70–80%', label: 'Estimated Precision@10' },
      ],
      keyTakeaways: [
        'Reduced literature triage from weeks of keyword trial-and-error to seconds of grounded, DOI-cited synthesis.',
        'Coordinated Git branching, milestone proposals, and final research poster delivery across a 3-person team on schedule.',
      ],
    },
    jp: {
      overview:
        'アリゾナ大学大学院データサイエンス修士課程の総括プロジェクト（Dr. Xiao Hu指導・3名チーム代表）として、デジタルヘルス分野の文献調査における「数千本の論文を手作業で選別する数週間のボトルネック」を解消する検索・質問応答エンジン「DHLitSearch」を設計・主導しました。データ収集から重複排除、医療特化ベクトルDB構築、複数LLM切替型RAGパイプラインまで中核アーキテクチャを担当しました。',
      architecture:
        '① 耐障害型データ収集層（`openalex_fetch.py`）：OpenAlex APIからの大規模取得において通信断に耐えるチェックポイント再開機構を実装し、計490,482件の学術メタデータを収集。\n② クレンジング・重複排除層（`deduplicate.py`）：正規化DOIキーおよびタイトル・抄録の衝突検査により、埋め込み計算前にノイズレコードと重複論文を徹底排除。\n③ BioBERTベクトル検索基盤（`biobert_embed.py`, `chromadb_store.py`）：医療・生命科学特化のBioBERTで768次元ベクトルを生成し、約10GBの永続化ChromaDB（HNSWインデックス）へ格納してミリ秒単位の検索を実現。\n④ マルチLLM対応RAG＆トピック分析（`rag_pipeline.py`, `bertopic_modeling.py`）：コストやプライバシー要件に応じてVertex AI・Gemini・ローカルOllama・BART要約フォールバックを自動切替する推論ルーターと、BERTopicによるテーマ可視化をStreamlit Webアプリに統合。',
      challenges: [
        '50万件規模のAPI取得における中断リスク：カーソル位置とバッチ状態を永続化する冪等チェックポイント設計により、レート制限や回線断からの無損失再開を実現。',
        '専門用語の文脈理解精度：汎用埋め込みモデルでは医療・mHealth特有の概念が混同されたため、768次元BioBERTを採用し上位検索のコサイン類似度92%超を達成。',
        'クラウドLLM障害・コスト制約への対応：単一API依存を避け、クラウド（Vertex/Gemini）から完全ローカル（Ollama・BART）まで統一インターフェースで切り替わる設計を確立。',
      ],
      impactMetrics: [
        { value: '490,482', label: '収集・重複排除済み論文数' },
        { value: '10 GB', label: 'BioBERT 768次元ベクトルDB' },
        { value: '92%+', label: '上位検索コサイン類似度' },
        { value: '70–80%', label: '領域別検索 Precision@10' },
      ],
      keyTakeaways: [
        '数週間を要していたシステマティックレビューの初期文献スクリーニングを、出典DOI付きの即時回答へと短縮。',
        '3名チームのタスク分担・Gitドキュメント整備・研究ポスター発表までをリーダーとして完遂。',
      ],
    },
  },

  hydrotek: {
    en: {
      overview:
        'During my 15-month Artificial Intelligence Internship at HydroTek Farm LLC (doubling as my B.Tech Capstone and the foundation for two first-author conference papers), I built an end-to-end edge-computing crop health and early pest-detection system for indoor hydroponic farms—taking the product from raw farm imagery to hardware-accelerated Coral TPU inference and cross-platform live operator alerts.',
      architecture:
        '1) Dual-Modality Vision Ingestion (OpenCV): Synchronized frame capture and preprocessing pipelines handling both standard RGB foliage imagery and thermal infrared camera streams to catch pre-symptomatic leaf stress.\n2) Custom CNN Training (TensorFlow / Keras): Curated and hand-annotated early-stage pest/health classes, applying targeted brightness, rotation, and leaf-occlusion augmentations plus decision-threshold calibration.\n3) Edge Quantization & Hardware Acceleration (TensorFlow Lite + Google Coral TPU): Converted trained Keras graphs into quantized INT8/TFLite flatbuffers compiled for the Coral Edge TPU coprocessor—running 100% offline inside the farm with zero internet dependency.\n4) Full-Stack Telemetry & Alerting (Flask + Ionic/Angular): Exposed edge detection events and confidence logs via a lightweight Python Flask REST API consumed by a responsive web and mobile Ionic/Angular monitoring console.',
      challenges: [
        'Severe Initial False Negatives (35% Baseline): Early-stage pests occupy tiny pixel footprints under harsh LED grow-lights; iterative dataset relabeling, color-space normalization, and augmentation lifted field detection from 35% to 82% (~90% validation accuracy).',
        'Zero-Cloud Greenhouse Connectivity: Farm racks had unreliable external bandwidth; post-training weight quantization in TensorFlow Lite preserved accuracy while fitting Coral TPU memory for instant local inference.',
        'Cross-Functional Integration Across 3 Workstreams: Coordinated a 3-person intern team spanning AI modeling, Flask backend APIs, and Angular mobile/web UI to deliver a unified live prototype on schedule.',
      ],
      impactMetrics: [
        { value: '~90%', label: 'CNN Validation Accuracy' },
        { value: '35% → 82%', label: 'Field Pest Detection Lift' },
        { value: '100%', label: 'Offline Coral TPU Execution' },
        { value: '2 Papers', label: 'First-Author Conference Publications' },
      ],
      keyTakeaways: [
        'Proved that quantized edge vision on low-power Coral TPU hardware can protect hydroponic crop yields (+25% reported operational improvement) without recurring cloud GPU bills.',
        'Published peer-reviewed findings at Multicon-W 2023 and Multicon-W 2024 as First Author.',
      ],
    },
    jp: {
      overview:
        '米国HydroTek Farm LLCでの1年3ヶ月にわたるAIインターンシップ（兼B.Tech卒業研究）にて、水耕栽培施設向けの早期害虫検知・植物健康モニタリングシステムをゼロから開発しました。画像収集・ラベリングから、Google Coral TPU上での完全オフライン量子化推論、Web・モバイル警報アプリ統合まで一気通貫で実装し、筆頭著者として国際会議論文2本を発表しました。',
      architecture:
        '① デュアルカメラ映像前処理（OpenCV）：可視光（RGB）カメラとサーマル（熱画像）カメラの2系統ストリームを取り込み、葉面温度異常と初期病害虫の双方を捉える前処理パイプラインを構築。\n② カスタムCNN学習（TensorFlow / Keras）：農場環境特有の育成LED照明ムラを考慮したデータ拡張・クラス不均衡補正・閾値チューニングを実施。\n③ エッジ量子化実装（TensorFlow Lite ＋ Google Coral TPU）：学習済みモデルをTFLite形式へ変換・量子化し、Coral TPUアクセラレータ上でクラウド通信を一切必要としない高速ローカル推論を実現。\n④ 監視API＆マルチ端末UI（Flask ＋ Ionic/Angular）：検知ログとリアルタイム警報を配信するFlask REST APIと、現場担当者がスマートフォン・PCの双方で確認できるIonic/Angularダッシュボードを統合。',
      challenges: [
        '育成LED環境下での初期検出率の低さ（当初35%）：微小な初期害虫と照明反射ノイズに対し、手作業での精密再ラベリングと特徴強調・拡張を反復し、現場検出精度を35%から82%（検証精度約90%）へ大幅に引き上げ。',
        '通信環境に依存しない完全オフライン要件：TFLite重み量子化により精度劣化を最小限に抑えつつCoral TPUメモリ制約内に収め、Wi-Fi切断時も停止しないエッジ監視を実現。',
        '3領域（AI・バックエンド・フロントエンド）の統合管理：3名インターンチームの進行・API仕様策定をリードし、実稼働プロトタイプを予定通り納入。',
      ],
      impactMetrics: [
        { value: '~90%', label: 'CNNモデル検証精度' },
        { value: '35% → 82%', label: '現場初期検出率の改善幅' },
        { value: '0 Cloud', label: 'Coral TPU完全オフライン稼働' },
        { value: '筆頭2本', label: 'Multicon-W 査読付き国際会議論文' },
      ],
      keyTakeaways: [
        'クラウドGPUコストをかけずに低消費電力エッジ端末で実用精度を達成し、水耕栽培の収量改善（約25%向上）に貢献。',
        'ハードウェア制約を見据えたモデル軽量化とフルスタック実装の双方を実務で経験。',
      ],
    },
  },

  podiumpulse: {
    en: {
      overview:
        'PodiumPulse is an active, in-progress full-stack tournament operations, live judging, and 16:9 arena LED broadcast platform built for simultaneous FIG and Indian (GFI / SGFI / CBSE / Khelo India) gymnastics championships. I prominently utilized modern AI-assisted software engineering tools to accelerate boilerplate and UI scaffolding while enforcing strict human-authored architectural contracts, deterministic scoring mathematics, and automated Vitest verification.',
      architecture:
        '1) Zero-Error Isomorphic Milli-Point Scoring Engine (`TypeScript 5` + `Vitest`): Encodes all D-panel, trimmed E-panel, artistry, time-of-flight, and penalty deductions across 7 disciplines (MAG, WAG, RG, AER, ACR, TRA, Parkour) as pure integer milli-points (`13.450 -> 13450`), completely preventing IEEE-754 floating-point tie-break bugs.\n2) Cloud-Primary + Worst-Case Chromebook Offline Architecture (`Next.js 15` App Router + `IndexedDB` + `BroadcastChannel`): Supports multi-seat scoped PIN judge pads syncing over Cloud Server-Sent Events (SSE), while offering instant switchover to offline Central Table Scorer mode syncing directly to a second Chromebook HDMI tab (16:9 Arena TV display) over browser `BroadcastChannel` with zero internet.\n3) Federation Governance & Verifiable Credentials (`Prisma 5` + RBAC): Models club authorization workflows (`PENDING -> AUTHORIZED`), DOB/age-category quota checks, Olympic rotation start-lists, anti-tamper inquiry audit trails, and QR-verifiable podium certificates (`/verify`).',
      challenges: [
        'Governing AI-Assisted Code Velocity Without Regression Drift: Rapid AI code generation can easily introduce subtle state or rounding bugs in sports scoring; mitigated by locking domain formulas behind deterministic integer math modules and mandatory Vitest unit/integration suites.',
        'Surviving Total Gymnasium Wi-Fi Collapse Mid-Competition: Designed an idempotent browser IndexedDB score queue paired with local `BroadcastChannel` IPC so the arena LED scoreboard continues updating over HDMI even if venue internet drops to zero.',
        'Multi-Discipline Rule Polymorphism: Unified 7 distinct gymnastics scoring formulas and custom grassroots compulsory scales (`10.000`) under one configurable event-builder schema.',
      ],
      impactMetrics: [
        { value: '7', label: 'Gymnastics Disciplines Supported' },
        { value: '0', label: 'Floating-Point Tie-Break Errors' },
        { value: '8 Modules', label: 'End-to-End Club to Arena TV Flow' },
        { value: 'Offline+SSE', label: 'Dual Cloud & Zero-Internet Sync' },
      ],
      keyTakeaways: [
        'Showcases practical AI-native engineering maturity: pairing high-velocity AI coding workflows with uncompromising test-driven domain guardrails (currently in active iterative refinement).',
        'Repository is kept private during active product development; full live walkthrough and architecture review available upon request.',
      ],
    },
    jp: {
      overview:
        'PodiumPulseは、国際体操連盟（FIG）およびインド国内連盟（GFI / SGFI / Khelo India）の複数大会同時運営・リアルタイム採点・会場16:9大型LED放映を担うフルスタックWebプラットフォーム（現在継続開発中）です。最新のAIコーディング支援ツールを積極的に活用して開発速度を高めつつ、採点ロジックの厳密な整数設計やオフライン耐性アーキテクチャ、Vitest自動テストによる品質統制を徹底しています。',
      architecture:
        '① 浮動小数点誤差ゼロの整数ミリポイント採点エンジン（`TypeScript 5` ＋ `Vitest`）：男子・女子体操、新体操、エアロビック、アクロ、トランポリン、パルクールの計7種目のDスコア・上下カットEスコア減点計算をすべて整数ミリポイント（例：`13.450点 → 13450`）で統一し、IEEE-754丸め誤差による同点順位バグを根絶。\n② クラウドSSE＋会場通信断サバイバル設計（`Next.js 15` ＋ `IndexedDB` ＋ `BroadcastChannel`）：通常時は審判席PINパッドからクラウドSSE経由でリアルタイム配信し、体育館のWi-Fi遮断時にはChromebookローカルのIndexedDBキューとBroadcastChannel通信により、インターネットゼロでもHDMI接続された16:9会場大型モニターへ即座に得点を反映。\n③ 連盟ガバナンス・監査証跡基盤（`Prisma 5`）：公認クラブ承認フロー、生年月日・年齢区分バリデーション、ローテーション自動生成、採点異議申立の改ざん防止監査ログ、QR検証付き表彰状発行（`/verify`）を統合。',
      challenges: [
        'AI支援開発における品質と決定論的正確性の担保：AI生成コードをそのまま受け入れるのではなく、ドメイン仕様書とVitest単体・統合テストスイートをガードレールとして設けることで高速開発とゼロ誤差品質を両立。',
        '競技会場の劣悪なネットワーク環境への対策：オフライン時はブラウザ内IndexedDBへ冪等キューイングし、回線復旧時に安全にクラウドDBへ同期するハイブリッド構成を設計。',
        '7種目におよぶ複雑な採点規則の共通モデル化：Eパネル審判人数（1〜6名）やチーム上位X-Y-Z集計ルールを柔軟に設定できる大会ビルダースキーマを構築。',
      ],
      impactMetrics: [
        { value: '7種目', label: 'FIG・国内体操競技採点ルール網羅' },
        { value: '誤差 0', label: '整数ミリポイント演算エンジン' },
        { value: '8機能群', label: '選手登録から会場TV放映まで統合' },
        { value: '完全耐障害', label: 'クラウドSSE＋オフラインHDMI同期' },
      ],
      keyTakeaways: [
        'AI開発ツールを使いこなす生産性と、ミッションクリティカルな要件を守り抜く設計・テスト規律の双方を実証（現在も機能拡張中）。',
        '開発進行中のためリポジトリは非公開ですが、面談にて実画面デモおよびコード設計の詳細解説が可能です。',
      ],
    },
  },

  'sentiment-nn': {
    en: {
      overview:
        'Built for the University of Arizona INFO 557 (Neural Networks) graduate CodaBench competition (#6936), this project tackled fine-grained 7-label multi-label emotion and sentiment classification on real-world conversational dialogues—designed from scratch in Keras without black-box pretrained LLM wrappers, and packaged publicly on Hugging Face Hub.',
      architecture:
        '1) Conversational NLP Preprocessing: Custom regex cleaning, frequency-bounded vocabulary indexer, integer sequence encoding, and fixed-horizon sequence padding across 6,260+ multi-turn dialogue utterances.\n2) Scratch Neural Architectures (Keras / TensorFlow): Designed and benchmarked two distinct families—multi-kernel 1D Convolutional Neural Networks (capturing local n-gram emotional phrases with global max/average pooling) and recurrent Bi-directional sequence models with spatial dropout and L2 weight decay.\n3) Multi-Label Calibration & Public Hub Packaging: Replaced single-label softmax with independent 7-unit sigmoid heads trained under binary cross-entropy, tuned per-class probability thresholds against validation Micro-F1, and exported reproducible model weights, JSON config, and tokenizer artifacts to `huggingface.co/hxrdik24/nn-sentiment-analysis`.',
      challenges: [
        'Co-Occurring Emotions & Severe Label Imbalance: Single dialogues carried multiple simultaneous labels while rare emotions had sparse support; per-label sigmoid heads and threshold tuning prevented majority labels from drowning minority classes.',
        'Overfitting on 6,260 Training Samples: Deeper recurrent stacks overfit rapidly on conversational slang; combining embedding dropout, spatial 1D dropout, and early-stopping callbacks stabilized blind test generalization.',
        'Reproducible Inference Outside Notebooks: Packaged preprocessing vocabulary, padding constants, and trained weights together on Hugging Face Hub so external evaluators can run deterministic predictions.',
      ],
      impactMetrics: [
        { value: '0.85', label: 'Micro-F1 on Blind CodaBench Test' },
        { value: '3,110', label: 'Unseen Competition Test Dialogues' },
        { value: '6,260+', label: 'Processed Training Utterances' },
        { value: '7 Labels', label: 'Simultaneous Multi-Label Outputs' },
      ],
      keyTakeaways: [
        'Demonstrated strong first-principles deep learning engineering—designing, regularizing, and shipping custom neural architectures rather than relying solely on API calls.',
        'Delivered an open, inspectable model repository on Hugging Face Hub alongside pytest-verified training code.',
      ],
    },
    jp: {
      overview:
        'アリゾナ大学大学院「INFO 557（ニューラルネットワーク）」のCodaBenchコンペティション（#6936）にて、対話テキストから7種類の感情ラベルを同時予測するマルチラベル分類モデルを開発しました。既存のブラックボックスAPIに頼らずKerasでゼロからCNN・RNNを設計・比較し、学習済み重みとトークナイザをHugging Face Hubに一般公開しました。',
      architecture:
        '① 対話テキスト前処理パイプライン：6,260件超の会話データに対し、ノイズ除去・語彙頻度フィルタリング・整数ID系列変換・固定長パディングを一貫処理する独自トークナイザを実装。\n② スクラッチ深層学習アーキテクチャ（Keras / TensorFlow）：局所的な感情表現フレーズを捉えるマルチカーネル1D-CNN（Global Pooling併用）と、文脈順序を捉える双方向RNN系モデルをスクラッチで構築し比較実験を実施。\n③ マルチラベル閾値最適化＆Hugging Face公開：出力層に7ユニット独立シグモイド＋Binary Cross-Entropyを採用し、検証セット上でMicro-F1を最大化する閾値調整を実施。モデル重みと語彙辞書を `huggingface.co/hxrdik24/nn-sentiment-analysis` にて再現可能な形で公開。',
      challenges: [
        '複数感情の同時生起とクラス不均衡：1つの発話に複数感情が含まれ希少クラスの学習が困難だったため、独立シグモイド出力とラベル別決定閾値の調整によりバランスを改善。',
        '中規模データ（6,260件）での過学習抑制：Spatial Dropout・L2正則化・学習率減衰・Early Stoppingを組み合わせ、未学習テストデータへの汎化性能を向上。',
        '第三者が即実行できる再現性の確保：前処理パラメータと学習済み重みをパッケージ化し、ノートブック外でも同一推論結果が得られる公開環境を整備。',
      ],
      impactMetrics: [
        { value: '0.85', label: 'CodaBench未学習テスト Micro-F1' },
        { value: '3,110件', label: 'ブラインド評価対話データ数' },
        { value: '6,260+件', label: '前処理・学習対話サンプル数' },
        { value: '7ラベル', label: 'マルチラベル同時感情予測' },
      ],
      keyTakeaways: [
        '事前学習API呼び出しにとどまらず、ニューラルネットの構造設計・正則化・評価指標最適化を基礎から実装できる技術力を実証。',
        'Hugging Face Hubへの公開まで完遂し、MLOpsを意識したモデル共有を実践。',
      ],
    },
  },

  'tucson-crime': {
    en: {
      overview:
        'Working with six years of raw municipal public-safety records from the Tucson Police Department (Jan 2018 – May 2024), I spearheaded data wrangling, spatiotemporal hotspot quantification, and Quarto dashboard layout coordination across a 6-person University of Arizona graduate analytics team (`VIZards`).',
      architecture:
        '1) Municipal Data Hygiene Pipeline (`R`, `dplyr`, `lubridate`): Ingested 181,688 raw police incident logs, reconciling mixed timestamp encodings, standardizing offense taxonomy hierarchies, deduplicating incident IDs, and validating latitude/longitude bounds into a clean 14-column analytical schema.\n2) Spatiotemporal Aggregation & GIS Mapping (`ggplot2`, Spatial Ward Polygons): Computed offense-category composition, ward-level choropleth density matrices across Tucson divisions (Midtown, South, West, East), year-over-year pandemic/post-pandemic trajectories, and 24-hour diurnal heatmaps.\n3) Collaborative Quarto Publication (`GitHub Pages` Deployment): Designed the multi-tab Quarto interactive dashboard structure and coordinated pull-request merges across 6 team contributors to ship `info-526-f24.github.io/project-01-VIZards/dashboard.html`.',
      challenges: [
        'Dirty Civic Coordinates & Missing Timestamps: Raw logs included zeroed-out coordinates and malformed string dates; built defensive R validation filters so spatial maps reflected real geographic concentration rather than null-island artifacts.',
        'Avoiding Misleading Raw Count Maps: Populous divisions naturally show higher raw counts; layered temporal shifts, division breakdowns, and offense-share proportions so civic readers could distinguish chronic hotspots (Ward 3 & evening windows) from noise.',
        '6-Person Parallel Git Collaboration: Established modular Quarto `.qmd` partials and clean branch merges to prevent merge conflicts across six simultaneous R authors.',
      ],
      impactMetrics: [
        { value: '181,688', label: 'Tucson PD Incident Logs Cleaned' },
        { value: '14 Cols', label: 'Standardized R Analytical Schema' },
        { value: 'Ward 3', label: 'Persistent Hotspot Quantified' },
        { value: '6 Members', label: 'Team Git & Quarto Coordination' },
      ],
      keyTakeaways: [
        'Delivered a live, publicly accessible civic intelligence dashboard turning noisy police logs into clear patrol-timing and ward-allocation evidence.',
        'Earned an A grade in INFO 526 while strengthening multi-author R/Quarto leadership.',
      ],
    },
    jp: {
      overview:
        '米国アリゾナ州ツーソン市警察の約6年間（2018年1月〜2024年5月）にわたる生犯罪記録181,688件を対象に、R言語による大規模データクレンジング・時空間ホットスポット解析・Quarto公開ダッシュボードの設計統合を6名チームの中心メンバーとして推進しました。',
      architecture:
        '① 大規模行政ログ整形パイプライン（`R`, `dplyr`, `lubridate`）：不統一な日時文字列、重複インシデント、欠損・異常緯度経度を検査・標準化し、181,688件の原票を信頼性の高い14列の分析用スキーマへ変換。\n② 地区別GIS・時系列可視化（`ggplot2`）：警察管区（Midtown / South / West / East）および行政区（Ward）単位のコロプレス地図、犯罪種別構成比、年次推移、24時間×曜日の発生密度ヒートマップを構築。\n③ 6名共同Quarto Webパブリッシング（`GitHub Pages`）：非技術者の行政・市民が直感的に操作できるダッシュボード画面構成を設計し、6名チームのGitブランチ統合を調整して公開サイトをリリース。',
      challenges: [
        '実データ特有の座標欠損・時刻表記ゆれ：無効座標やタイムゾーンずれによる誤集計を防ぐため、厳格な境界値バリデーション処理をRで実装。',
        '非技術者への誤解なきデータ伝達：単なる件数比較だけでなく構成比・時間帯ピークを併記することで、第3地区（Ward 3）および夜間帯の持続的リスクを正確に可視化。',
        '6名同時開発でのコンフリクト防止：Quartoコンポーネント分割とGit運用ルールを整え、納期通りの高品質リリースを達成。',
      ],
      impactMetrics: [
        { value: '181,688件', label: 'クレンジング・解析した警察記録' },
        { value: '14カラム', label: '標準化済みR分析データ基盤' },
        { value: 'Ward 3', label: '特定した重点警戒ホットスポット' },
        { value: '6名体制', label: 'Git共同開発・ダッシュボード統合' },
      ],
      keyTakeaways: [
        '複雑な公共安全データを誰もが理解できるインタラクティブ地図・グラフへ昇華し、警備リソース配分の意思決定を支援。',
        '大学院可視化科目（INFO 526）にて最高評価（A）を獲得。',
      ],
    },
  },

  'telco-churn': {
    en: {
      overview:
        'Standard churn tutorials train a classifier, print "0.84 AUC" at a default 0.50 probability cutoff, and stop—leaving retention managers with zero financial guidance. I built this project to bridge predictive machine learning with decision economics and SHAP explainability so every flagged subscriber ties directly to expected net profit.',
      architecture:
        '1) Leakage-Safe Feature Pipeline (`scikit-learn` ColumnTransformer): Encoded contract structure, tenure cohorts, internet service tiers, payment rails, and monthly/total charge ratios inside cross-validated pipelines.\n2) Model Benchmarking (`Logistic Regression` vs. `XGBoost`): Compared linear regularized models against gradient-boosted trees across ROC-AUC (`0.846` vs. `0.845`) and Average Precision (`0.66`), proving the core churn signal is predominantly linear once properly encoded.\n3) Profit-Curve Threshold Optimization: Formulated a retention campaign P&L matrix weighing lost subscriber LTV against incentive/contact cost (~7:1 asymmetry) and swept probability cutoffs from `0.05` to `0.95`, locating the profit-maximizing threshold at `0.29`.\n4) Global & Local Explainability (`SHAP`): Generated beeswarm summary plots and individual customer waterfall explanations so retention agents know *why* a specific account is at risk.',
      challenges: [
        'Why Default 0.50 Threshold Wastes Money: Missing a true churner costs ~7× more than offering a discount to a loyal user; lowering the action cutoff to 0.29 captured high-value at-risk users and unlocked +$46,150 test-set profit lift.',
        'Resisting Unnecessary Model Complexity: When Logistic Regression matched XGBoost (0.846 vs 0.845 AUC), documented the finding transparently rather than forcing complex ensembles without uplift.',
        'Actionable Agent Interventions: Paired churn probabilities with local SHAP attributions revealing month-to-month contracts, early tenure (<12 mos), and fiber-optic price sensitivity as the top actionable levers.',
      ],
      impactMetrics: [
        { value: '+$46,150', label: 'Test-Set Profit Lift vs 0.50 Cutoff' },
        { value: '0.29', label: 'Profit-Maximizing Decision Threshold' },
        { value: '0.845', label: 'Held-Out Test ROC-AUC' },
        { value: '0.66', label: 'Precision-Recall Average Precision' },
      ],
      keyTakeaways: [
        'Demonstrates business-first ML thinking prized by product and commercial teams: optimizing real currency impact rather than vanity accuracy.',
        'Serialized full trained pipeline (`churn_model.pkl`) alongside reproducible evaluation and SHAP visual artifacts.',
      ],
    },
    jp: {
      overview:
        '一般的な解約予測プロジェクトは「AUC 0.84（デフォルト閾値0.50）」の算出で終わりがちですが、実務では「解約見落としによるLTV損失」と「引き留め施策コスト」に大きな非対称性があります。本プロジェクトでは予測モデルをマーケティング損益（P&L）数理モデルおよびSHAP説明可能AIと結合し、純利益を最大化する意思決定エンジンを構築しました。',
      architecture:
        '① リーク防止型前処理パイプライン（`scikit-learn`）：契約形態、契約期間、回線種別、決済手段、月額・累計課金特徴量を交差検証パイプライン内で安全にエンコーディング。\n② モデル比較検証（ロジスティック回帰 vs `XGBoost`）：ROC-AUC（0.846 vs 0.845）およびAverage Precision（0.66）で厳密に比較し、適切な特徴量設計下では線形モデルでも同等以上の高い汎化性能が出ることを検証。\n③ 期待利益最大化による閾値最適化：顧客流出損失が施策コストの約7倍に上る経済条件を損益関数として定式化し、確率閾値0.05〜0.95を走査して利益最大化閾値 `0.29` を導出。\n④ グローバル＆顧客別理由可視化（`SHAP`）：全体重要度と顧客一人ひとりの解約リスク要因（Waterfall図）を出力し、現場オペレーターが最適な提案を行える仕組みを整備。',
      challenges: [
        'デフォルト閾値（0.50）による機会損失の解消：高リスク顧客の取り逃しコストを反映して閾値を0.29へ引き下げることで、テストセット単体で +$46,150 の純利益改善を定量実証。',
        '複雑モデル偏重の回避：XGBoostとロジスティック回帰が同精度であることを客観的に示し、解釈性と運用保守性に優れた選定判断を提示。',
        '現場アクションへの接続：SHAP分析により「月次契約」「初期契約層」「光回線の価格感度」が3大離脱要因であることを特定し、具体的な契約転換施策へ接続。',
      ],
      impactMetrics: [
        { value: '+$46,150', label: '閾値最適化によるテスト利益改善額' },
        { value: '0.29', label: '導出した利益最大化カットオフ閾値' },
        { value: '0.845', label: 'テストデータ ROC-AUC' },
        { value: 'SHAP完備', label: '全体・顧客個別の予測根拠可視化' },
      ],
      keyTakeaways: [
        '単なる精度競争ではなく「ビジネス利益への変換」と「現場への説明責任」まで設計できる実践的データサイエンス力を証明。',
        '学習済みパイプライン（`churn_model.pkl`）と評価チャート一式を再現可能な構成で公開。',
      ],
    },
  },

  'retail-eda': {
    en: {
      overview:
        'An investigative commercial profitability audit across four years of US Superstore operations ($2.3M revenue, 9,994 line-item orders). Despite healthy top-line sales growth and a 12.5% aggregate margin, 20% of all orders were losing money—I conducted deep statistical forensics to isolate the exact pricing and category leaks.',
      architecture:
        '1) Transaction-Level Margin Profiling (`Python`, `pandas`): Audited all 9,994 order rows across segment, region, category, sub-category, discount tier, and shipping mode.\n2) Statistical Correlation & Cliff Detection (`Seaborn`, `Matplotlib`): Quantified bivariate elasticity between promotional discount depth and net margin (`r = -0.86`) and segmented P&L buckets across 10% discount intervals.\n3) Sub-Category & Regional Decomposition: Benchmarked unit economics across 17 sub-categories and 4 US regions plus Q1–Q4 seasonality curves, compiling findings into an executive commercial report (`report.md`).',
      challenges: [
        'Top-Line Growth Masking Margin Bleeding: Revenue grew 29% in 2016 and 20% in 2017, hiding severe per-order losses; isolating order-level loss rates exposed that 1 in 5 transactions destroyed profit.',
        'Pinpointing the Exact Promotional Cliff: Mapped profit distributions by discount bracket to prove that 0–20% discounts remain profitable, whereas every bracket >20% loses money systematically (-$299 average loss at 40%+ discounts).',
        'Category Capital Misallocation: Demonstrated that Furniture generated minimal profit (Tables lost -$17,725 on $206K sales) while Technology delivered 8× higher profit on comparable revenue (led by Copiers at +$55,618).',
      ],
      impactMetrics: [
        { value: '-0.86', label: 'Discount-to-Profit Correlation' },
        { value: '20% Cap', label: 'Exact Profitability Cliff Identified' },
        { value: '-$299', label: 'Avg Loss per Order at 40%+ Discount' },
        { value: '8× Profit', label: 'Technology vs Furniture Margin Ratio' },
      ],
      keyTakeaways: [
        'Delivered concrete, enforceable commercial rules: cap discretionary discounts at 20% and reprice/unbundle Furniture Tables in the Central region (8% margin vs 15% in West).',
        'Structured findings as an executive decision memo (`report.md`) backed by publication-ready discount-cliff and category P&L charts.',
      ],
    },
    jp: {
      overview:
        '米国小売スーパーストアの4年間・計9,994件（売上230万ドル・平均利益率12.5%）の取引データを対象とした収益漏洩フォレンジック分析です。売上成長の裏で「全注文の5件に1件が赤字」となっている構造原因を統計的に解明し、具体的な価格統制ルールを策定しました。',
      architecture:
        '① 明細レベル損益プロファイリング（`Python`, `pandas`）：9,994件の全取引について地域・顧客区分・17サブカテゴリ・割引階層別の利益貢献度を分解。\n② 割引弾力性・赤字境界の統計検証（`Matplotlib`, `Seaborn`）：割引率と利益率の強い負の相関（`r = -0.86`）を定量化し、割引ステップごとの損益分岐点を特定。\n③ 時系列・地域ギャップ分析：Q4偏重の季節性（Q1比2.4倍）や成長率鈍化（29%→20%）、Central地域の低収益構造（8% vs West 15%）を体系化し経営レポート（`report.md`）として文書化。',
      challenges: [
        '売上成長に隠れた赤字注文の可視化：全体売上が伸びている中でも個別注文の20%が損失を出している実態を分布分析で浮き彫りに。',
        '明確な割引上限ルールの導出：「20%を超える割引は例外なく期待損益がマイナスになり、40%以上の割引では1注文平均299ドルの赤字になる」という現場で即運用可能な閾値を特定。',
        '商材ポートフォリオの収益格差特定：売上20.6万ドルで -$17,725 の赤字を出していたTables（家具）と、+$55,618 の高収益を生むCopiers（技術系は家具の8倍の利益効率）の対比を明確化。',
      ],
      impactMetrics: [
        { value: '-0.86', label: '割引率と利益率の相関係数' },
        { value: '20%上限', label: '特定した黒字維持の割引境界線' },
        { value: '-$299', label: '40%超割引時の1注文平均損失' },
        { value: '8倍', label: 'Technology対Furniture利益効率差' },
      ],
      keyTakeaways: [
        '抽象的な集計にとどまらず、「裁量割引20%上限設定」「赤字家具カテゴリの販促見直し」という即効性ある経営改善策へ直結させました。',
        '割引境界チャートと地域・商材別損益分解を含む経営層向け意思決定レポート（`report.md`）として体系化。',
      ],
    },
  },

  'docker-etl': {
    en: {
      overview:
        'Designed and containerized a 3-tier local data engineering and low-latency reporting architecture demonstrating how normalized relational e-commerce workloads in PostgreSQL can be enriched in Python and indexed into OpenSearch behind a FastAPI microservice.',
      architecture:
        '1) Operational Relational Store (`PostgreSQL` + `postgres_init/01_schema_and_data.sql`): Auto-bootstraps normalized transactional schemas (`orders`, `customers`, `products`, `reviews`) and seeds realistic multi-country e-commerce data on container startup.\n2) Python Enrichment & Denormalization Engine (`app/etl.py`): Extracts relational joins, computes derived commercial KPIs (net profit margins, order totals, review sentiment summaries), and transforms records into nested analytical JSON documents.\n3) Search-Backed Reporting Microservice (`OpenSearch` + `FastAPI` in `app/main.py` & `docker-compose.yml`): Indexes enriched documents into OpenSearch and exposes `/health`, `POST /api/etl/run`, `GET /api/reports/sales-overview`, and `GET /api/reports/search` for instant country/status/keyword filtering without runtime SQL JOINs.',
      challenges: [
        'Eliminating Expensive Runtime SQL Joins: Pre-aggregating order, product, and review metrics into denormalized OpenSearch documents moved compute cost to ETL sync time and made analytical queries instantaneous.',
        'Deterministic Multi-Container Startup Ordering: Configured `entrypoint.sh` health polling and Docker Compose networking so FastAPI and the ETL runner wait cleanly for PostgreSQL schema seeding and OpenSearch cluster readiness.',
        'Idempotent On-Demand Syncing: Designed `POST /api/etl/run` so re-running the pipeline updates indexed documents cleanly without duplicating reporting counts.',
      ],
      impactMetrics: [
        { value: '3 Containers', label: 'Postgres + OpenSearch + FastAPI Stack' },
        { value: '0 SQL Joins', label: 'At Analytical Query Runtime' },
        { value: '4 Endpoints', label: 'Health, ETL Trigger, Overview & Search' },
      ],
      keyTakeaways: [
        'Proves hands-on data engineering fluency across SQL schema design, Python ETL orchestration, search indexing, REST APIs, and Docker reproducibility.',
        'Packaged a single-command `docker compose up --build -d` environment with automated health checks and on-demand index refresh.',
      ],
    },
    jp: {
      overview:
        '正規化されたリレーショナル業務DB（PostgreSQL）からPython ETLでデータを抽出・指標付加し、OpenSearchとFastAPIを通じて高速な集計・検索APIとして配信する3層コンテナ完結型データエンジニアリング基盤を構築しました。',
      architecture:
        '① 業務RDB層（`PostgreSQL` ＋ 自動初期化SQL）：コンテナ起動時に `orders`, `customers`, `products`, `reviews` 等の正規化スキーマ構築と初期データ投入を自動実行。\n② 抽出・非正規化変換エンジン（`app/etl.py`）：複数テーブルを結合し、利益率やレビュー感情指標を事前計算した検索最適化JSONドキュメントへ変換してOpenSearchへ一括ロード。\n③ 高速分析API層（`OpenSearch` ＋ `FastAPI` `app/main.py`）：`GET /api/reports/sales-overview`（国・ステータス・カテゴリ別集計）や `GET /api/reports/search`（条件横断検索）を公開し、`docker compose up --build -d` 1コマンドで全環境を再現可能に構成。',
      challenges: [
        '集計クエリ実行時の重いSQL JOIN排除：RDBへの直接集計ではなくOpenSearch非正規化インデックスへオフロードするCQRS的パイプラインにより、高速レスポンスを実現。',
        '複数コンテナ起動順序とヘルスチェック制御：DB初期化とOpenSearchクラスタ起動完了を待機する `entrypoint.sh` と `/health` 監視を実装し、起動失敗を防止。',
        'オンデマンド再同期の冪等性確保：`POST /api/etl/run` による再取り込み時に集計値が重複しないドキュメントID設計を採用。',
      ],
      impactMetrics: [
        { value: '3層Docker', label: 'Postgres・OpenSearch・FastAPI統合' },
        { value: 'JOIN遅延 0', label: '非正規化インデックスによる即応検索' },
        { value: '1コマンド', label: 'Docker Composeによる完全環境再現' },
      ],
      keyTakeaways: [
        'モデル構築前段のデータ抽出・スキーマ変換・コンテナAPI配信まで自走できるデータエンジニアリング実装力を実証。',
        'ヘルスチェックと冪等な再同期エンドポイントを備え、本番マイクロサービス運用を意識した再現性の高い構成を実現。',
      ],
    },
  },

  'brazilian-ecom': {
    en: {
      overview:
        'Completed for INFO 511 (Foundations of Data Science) at the University of Arizona in a 2-person collaboration, this study integrated the 8-table Brazilian Olist E-Commerce marketplace dataset (100,000+ real orders from 2016–2018) to quantify how interstate logistics delays, payment structures, and product categories shape customer satisfaction.',
      architecture:
        '1) Multi-Schema Relational Assembly (`pandas`, `NumPy`): Joined `orders`, `order_items`, `order_reviews`, `order_payments`, `customers`, `products`, `sellers`, and `geolocation` schemas with strict primary/foreign key integrity checks.\n2) Temporal & Geospatial Feature Engineering: Computed actual-vs-estimated delivery deltas, seller-to-customer state corridor distances, freight-to-price ratios, and installment payment behaviors.\n3) Visual Analytics & Predictive Modeling (`Plotly`, `Seaborn`, `scikit-learn`): Built interactive delivery-performance and cohort charts alongside baseline review-score classification and delivery-time estimation models.',
      challenges: [
        '8-Table Cardinality Pitfalls: One order maps to multiple items, sellers, and split payment installments; careful pre-aggregation prevented fan-out row duplication from distorting revenue totals.',
        'Isolating True Drivers of 1-Star Reviews: Proved that late arrival relative to promised SLA—far more than absolute transit days—triggers steep review-score collapse across cross-state corridors.',
        'Noisy Geolocation Coordinates: Aggregated zip-prefix centroids cleanly to map seller supply hubs (São Paulo concentration) against underserved northern buyer states.',
      ],
      impactMetrics: [
        { value: '100K+', label: 'Real Marketplace Orders Modeled' },
        { value: '8 Schemas', label: 'Relational CSV Tables Unified' },
        { value: '2016–2018', label: 'Multi-Year Logistics & Review Span' },
      ],
      keyTakeaways: [
        'Strengthened relational data modeling discipline on real multi-entity marketplace schemas and translated delivery variance into SLA recommendations.',
        'Co-authored reproducible visual analytics and baseline classification/regression workflows across 2-person Git collaboration.',
      ],
    },
    jp: {
      overview:
        'アリゾナ大学大学院「INFO 511（データサイエンス基礎）」の最終プロジェクト（2名共同開発）として、ブラジル最大級EC「Olist」の実取引データ（2016〜2018年・10万件超の注文・全8テーブル）を統合解析し、配送遅延・決済手段・地域間物流が顧客レビュースコアに与える影響をモデル化しました。',
      architecture:
        '① 8テーブル統合データマート構築（`pandas`, `NumPy`）：注文・明細・決済・レビュー・顧客・商品・出品者・位置情報の8スキーマを主キー整合性を保ちながら結合。\n② 物流SLA・地理特徴量エンジニアリング：予定配達日と実配達日の差分日数、出品者〜購入者間の州間距離、送料比率、分割払い回数などの特徴量を設計。\n③ インタラクティブ可視化＆予測モデリング（`Plotly`, `Seaborn`, `scikit-learn`）：地域別配送ボトルネックの対話的可視化と、顧客満足度（レビュースコア）および配送所要日数の予測ベースラインを構築。',
      challenges: [
        '1対多テーブル結合による集計膨張の防止：1注文に複数商品・複数分割決済が紐づく構造に対し、粒度管理を徹底して売上・送料の二重計上を回避。',
        '低評価レビューの真因特定：単純な配送日数よりも「提示予定日からの遅延日数（SLA違反）」が星1レビュー急増の決定要因であることを定量検証。',
        '位置情報テーブルのノイズ処理：郵便番号プレフィックス単位の重心集約により、サンパウロ集中型の出品者網と遠隔州の配送課題を鮮明に地図化。',
      ],
      impactMetrics: [
        { value: '10万件超', label: '解析した実ECマーケットプレイス注文' },
        { value: '8スキーマ', label: '結合・正規化した関連データテーブル' },
        { value: '3年間', label: '2016〜2018年の時系列購買・物流網羅' },
      ],
      keyTakeaways: [
        '複雑なECリレーショナルデータから物流品質改善に直結するインサイトと予測モデルを導出する一連の実務フローを体得。',
        '2名共同のGit開発を通じて、前処理の再現性とインタラクティブ可視化による明確なストーリーテリングを両立。',
      ],
    },
  },

  'statistical-nlp': {
    en: {
      overview:
        'Across University of Arizona graduate NLP engineering tracks (`INFO 555` Applied NLP & `INFO 557` Statistical NLP), I built a comprehensive, unit-tested suite of classical and transformer NLP pipelines—earning 4.0 (A) grades while implementing text classification, sequence labeling, custom data collators, and machine-generation metrics from the ground up.',
      architecture:
        '1) Deterministic Text Preprocessing & TF-IDF Ensembles: Implemented custom tokenizers, stop-word/morphology handlers, n-gram TF-IDF sparse vectorizers, and tuned ensemble classifiers evaluated via class-wise Precision, Recall, and macro-F1.\n2) Sequence Labeling & Structured Prediction: Built token-level tagging workflows handling boundary transitions and out-of-vocabulary tokens.\n3) Pretrained Language Model Adaptation & BLEU/ROUGE Harnesses: Authored custom batch `datacollator.py` padding modules, three progressive pretrained transformer fine-tuning notebooks (`pretrainedlmA/B/C`), and local `BLEU` / `ROUGE` evaluation harnesses validated against automated `pytest` suites (`test.py`, `test_grads.py`).',
      challenges: [
        'Passing Strict Automated Grading & Gradient Tests: Every module had to satisfy deterministic `conftest.py` / `pytest` contracts including gradient flow checks (`test_grads.py`) and edge-case tokenization.',
        'Balancing Bias & Variance on Sparse Lexical Spaces: High-dimensional n-gram TF-IDF matrices overfit rare tokens; systematic regularization and ensemble weighting improved minority-class F1.',
        'Bridging Classical & Transformer Paradigms: Benchmarked when lightweight TF-IDF ensembles rival heavy pretrained LMs at a fraction of latency.',
      ],
      impactMetrics: [
        { value: '4.0 / A', label: 'Graduate NLP Track Achievement' },
        { value: '4 Suites', label: 'Preproc, Classification, Seq & PLM' },
        { value: 'Pytest', label: 'Automated Unit & Gradient Verification' },
      ],
      keyTakeaways: [
        'Provides deep foundational mastery of tokenization, batch collation, loss gradients, and evaluation metrics beneath modern LLM frameworks.',
        'Verified every preprocessing, classification, sequence-labeling, and BLEU/ROUGE component against deterministic `pytest` unit and gradient harnesses.',
      ],
    },
    jp: {
      overview:
        'アリゾナ大学大学院の自然言語処理トラック（INFO 555 応用NLP／統計的NLP）にて、前処理・TF-IDFアンサンブル分類・系列ラベリング・事前学習済み言語モデル（PLM）適応・BLEU/ROUGE評価器までを厳格な自動テスト（`pytest`）基準で実装し、最高評価（A / GPA 4.0）を獲得しました。',
      architecture:
        '① テキスト正規化＆統計的特徴量分類：カスタムトークナイザ、NグラムTF-IDF疎行列生成、およびバイアス・バリアンスを制御したアンサンブル分類器をスクラッチ実装。\n② 系列ラベリング（Sequence Labeling）：未知語（OOV）や系列境界を考慮したトークン単位タグ付けパイプラインを構築。\n③ Transformer適応＆自動評価ハーネス（`datacollator.py`, `BLEU/ROUGE`）：ミニバッチ動的パディングを担う独自データコレータ、3段階の事前学習LM実験（`pretrainedlmA/B/C`）、および勾配検証（`test_grads.py`）を含む自動単体テスト群を完備。',
      challenges: [
        '厳格な単体テスト・勾配テストへの適合：エッジケース入力や逆伝播の数値整合性を検証する `pytest` スイートを全課題でクリアする堅牢なモジュール設計を徹底。',
        '高次元スパース特徴空間での過学習制御：クラス別Precision・Recall・F1の誤分類分析に基づき特徴量選択とアンサンブル重みを最適化。',
        '古典手法とTransformerの特性比較：計算コストと精度のトレードオフを定量比較し、要件に応じたモデル選定眼を養成。',
      ],
      impactMetrics: [
        { value: 'GPA 4.0', label: '大学院NLP科目 最高評価（A）取得' },
        { value: '4モジュール', label: '前処理・分類・系列・事前学習LM網羅' },
        { value: 'Pytest検証', label: '単体テスト・勾配チェック完備' },
      ],
      keyTakeaways: [
        'LLMフレームワークの内部構造（トークン化、コレータ、評価指標算出）を基礎から正確に実装・デバッグできる技術基盤を確立。',
        '全モジュールで自動単体テスト・勾配検証をパスする保守性の高い研究開発コード品質を徹底。',
      ],
    },
  },

  'sparks-analytics': {
    en: {
      overview:
        'During my Data Science & Business Analytics Internship at The Sparks Foundation (GRIP), I delivered five self-contained analytical case studies across four distinct domains—spanning supervised regression, unsupervised K-Means clustering, retail margin EDA, and professional sports strategy.',
      architecture:
        '1) Supervised Learning (Student Performance Predictor): Built, cross-checked, and residual-tested a Python `scikit-learn` linear regression pipeline mapping study hours to exam scores (`95%` training fit, `R² = 0.8805` test performance verified via MAE & RMSE).\n2) Unsupervised Clustering (Iris Taxonomy): Standardized multi-dimensional botanical features and applied Within-Cluster-Sum-of-Squares (WCSS) Elbow diagnostics to validate `K = 3` optimal K-Means centroids with clear decision-boundary plots.\n3) Sports & Commercial EDA (IPL Cricket & Retail): Analyzed match-level Indian Premier League logs to quantify toss-decision win probabilities alongside multi-category retail visual storytelling.',
      challenges: [
        'Guarding Against Small-Sample Overfitting: Validated regression generalization strictly on held-out test splits using MAE, RMSE, and R² rather than reporting training fit alone.',
        'Objective Cluster Selection: Grounded unsupervised cluster count selection mathematically in Elbow inflection curvature rather than arbitrary visual guessing.',
        'Translating Stats for Non-Technical Readers: Framed IPL findings (61% tendency for toss winners to field first and chase) directly around broadcast and brand-endorsement decisions.',
      ],
      impactMetrics: [
        { value: 'R² = 0.88', label: 'Held-Out Student Score Test Fit' },
        { value: '5 Studies', label: 'Delivered Across 4 Domains in 2 Mos' },
        { value: '61%', label: 'IPL Field-First Toss Strategy Trend' },
      ],
      keyTakeaways: [
        'Built fast, disciplined end-to-end analytical delivery habits—from raw CSV cleaning to stakeholder-ready visual narratives.',
        'Demonstrated versatility across supervised regression, unsupervised clustering diagnostics, sports strategy, and retail margin forensics.',
      ],
    },
    jp: {
      overview:
        'The Sparks Foundation（GRIPプログラム）でのインターンシップにて、2ヶ月という短期間で教育・分類・スポーツ・小売の4領域にわたる計5件のエンドツーエンド分析ケーススタディを完遂しました。',
      architecture:
        '① 教師あり回帰モデリング（試験スコア予測）：Python（`pandas`, `scikit-learn`）で学習時間と試験成績の回帰モデルを構築し、残差診断およびMAE・RMSE評価によりテスト決定係数 `R² = 0.8805` を達成。\n② 教師なしクラスタリング（Iris最適分割検証）：特徴量スケーリング後にWCSS（クラスタ内誤差平方和）エルボー法を適用し、最適クラスタ数 `K = 3` を数学的に検証・可視化。\n③ スポーツ戦略＆ビジネスEDA（IPLクリケット分析）：歴代試合ログからコイントス選択と勝率の関係を定量化し、スポンサー露出戦略向けのビジュアルレポートを作成。',
      challenges: [
        '訓練精度偏重の排除：訓練データ（95%）とテストデータ（88%）の乖離をMAE・RMSEで厳密に監視し、過学習のない汎化モデルを構築。',
        '客観的根拠に基づくクラスタ数決定：主観に頼らずエルボー曲線の屈曲点解析によって `K = 3` の妥当性を立証。',
        '非技術ステークホルダーへの訴求：IPLトス勝者の61%が先攻守備を選ぶ傾向を、広告・スポンサー施策の判断材料として分かりやすく構造化。',
      ],
      impactMetrics: [
        { value: 'R² = 0.88', label: '成績予測テストセット決定係数' },
        { value: '5案件完遂', label: '4ドメイン横断ケーススタディ納入' },
        { value: '61%傾向', label: 'IPL先攻守備優位の定量特定' },
      ],
      keyTakeaways: [
        '限られた期間内でデータ前処理からモデル検証・非技術者向けレポーティングまで高速かつ丁寧に仕上げる実務基礎を確立。',
        '回帰・クラスタリング・ビジネスEDAなど課題特性に応じて最適な統計・機械学習手法を使い分ける応用力を実証。',
      ],
    },
  },

  'sign-language': {
    en: {
      overview:
        'Collaboratively engineered a real-time assistive computer-vision system translating hand-sign gestures from live webcam streams into readable predictions—aimed at lowering everyday communication barriers for deaf and hard-of-hearing users.',
      architecture:
        '1) Real-Time Video ROI Capture (`OpenCV`): Configured low-latency webcam frame acquisition, region-of-interest cropping, color-space skin/background normalization, and frame resizing to maintain smooth interactive FPS.\n2) Deep Gesture Classifier (`TensorFlow` / Deep CNN): Trained a convolutional neural network over multi-angle hand-sign image samples augmented for illumination shifts, rotation, and scale variance.\n3) Live Overlay HUD: Rendered predicted sign labels and confidence scores directly onto the live video stream with temporal smoothing to prevent single-frame flicker.',
      challenges: [
        'Background Clutter & Uneven Room Lighting: Raw camera feeds caused erratic contours; ROI isolation, contrast normalization, and brightness augmentation stabilized predictions across indoor environments.',
        'Balancing Frame Rate vs. Model Depth: Tuned input tensor resolution and conv-layer depth so CPU webcam inference ran smoothly in real time while reaching 95% recognition accuracy.',
        'Reducing Frame-to-Frame Label Jitter: Smoothed consecutive frame probabilities before updating the displayed gesture.',
      ],
      impactMetrics: [
        { value: '95%', label: 'Sign-Language Recognition Accuracy' },
        { value: 'Real-Time', label: 'Live OpenCV Webcam Inference' },
        { value: 'Assistive AI', label: 'Accessibility-Focused Vision Design' },
      ],
      keyTakeaways: [
        'Reinforced practical computer-vision engineering under live camera noise, latency budgets, and human-factors usability.',
        'Applied deep learning directly to social accessibility, bridging real-time OpenCV capture with high-accuracy CNN gesture inference.',
      ],
    },
    jp: {
      overview:
        '聴覚障がいのある方の円滑なコミュニケーションを支援するため、ライブWebカメラ映像から手指の手話ジェスチャーをリアルタイムで識別しテキスト表示する支援AIシステムを共同開発しました。',
      architecture:
        '① リアルタイム映像取得＆関心領域（ROI）前処理（`OpenCV`）：Webカメラからの低遅延フレーム取得、手領域の切り出し、照明補正・リサイズ処理を高速パイプラインとして実装。\n② 深層学習ジェスチャー分類器（`TensorFlow` CNN）：撮影角度・手の大きさ・室内照度の変化に対するデータ拡張を施した畳み込みニューラルネットワークを学習。\n③ ライブ認識オーバーレイUI：単一フレームのちらつきを抑える確率平滑化を行いながら、認識結果と確信度を映像上にリアルタイム描画。',
      challenges: [
        '背景ノイズと室内照明変化への頑健性確保：ROI抽出とコントラスト正規化・明度拡張を組み合わせ、異なる室内環境でも安定した特徴抽出を実現。',
        '推論速度（FPS）と認識精度の両立：入力解像度とCNN層構成を最適化し、リアルタイム応答性を維持したまま認識精度95%を達成。',
        'フレーム間の予測ちらつき抑制：連続フレームの信頼度を考慮することで実用的な表示安定性を確保。',
      ],
      impactMetrics: [
        { value: '95%', label: 'リアルタイム手話ジェスチャー認識精度' },
        { value: '低遅延', label: 'OpenCVライブカメラ推論パイプライン' },
        { value: '支援技術', label: 'アクセシビリティ課題解決型AI' },
      ],
      keyTakeaways: [
        '静止画ベンチマークではなく、実カメラ入力のノイズや遅延制約を乗り越える実践的コンピュータビジョン開発力を習得。',
        'AI技術を社会的なアクセシビリティ向上へ還元するユーザー視点のプロダクト設計を経験。',
      ],
    },
  },

  'movie-rec': {
    en: {
      overview:
        'Designed a personalized movie recommendation engine that overcomes the classic cold-start and filter-bubble weaknesses of single-paradigm recommenders by combining collaborative user-rating patterns with content metadata similarity.',
      architecture:
        '1) Content-Based Feature Vectorizer (`pandas`, `scikit-learn`): Extracted genres, cast, director, and plot-keyword TF-IDF representations to compute pairwise item-to-item cosine similarity matrices.\n2) Collaborative Filtering Layer: Modeled user-item rating interaction matrices to surface latent taste neighbors across historical viewer behavior.\n3) Adaptive Hybrid Ranking Blender: Combined normalized content-similarity and collaborative affinity scores with fallback weighting for sparse or newly added titles.',
      challenges: [
        'Cold-Start Sparsity on Long-Tail Titles: Pure collaborative filtering failed on movies with few ratings; blending content metadata vectors kept new or niche films discoverable.',
        'Breaking Monotonous Genre Echo Chambers: Pure metadata matching recommended near-identical sequels; injecting collaborative neighbor signals diversified top-N suggestions and lifted relevance by +20%.',
        'Matrix Memory Efficiency: Pruned sparse vocabulary features and precomputed top-K similarity neighbors for responsive lookup.',
      ],
      impactMetrics: [
        { value: '+20%', label: 'Personalized Relevance Improvement' },
        { value: '2 Engines', label: 'Collaborative + Content Hybrid Fusion' },
        { value: 'Cold-Start', label: 'Resilient on Sparse Rating Histories' },
      ],
      keyTakeaways: [
        'Demonstrated practical recommender-system trade-off engineering—blending complementary ML signals to improve user-facing relevance.',
        'Designed lightweight similarity caching and sparse-rating fallbacks suitable for responsive catalog discovery.',
      ],
    },
    jp: {
      overview:
        '単独手法の推薦システムが抱える「コールドスタート問題（評価数の少ない作品の推薦困難）」と「フィルターバブル（類似作ばかりへの偏り）」を同時に解決するため、協調フィルタリングとコンテンツベース手法を融合したハイブリッド映画推薦エンジンを構築しました。',
      architecture:
        '① コンテンツ類似度計算層（`pandas`, `scikit-learn`）：ジャンル・監督・出演者・キーワードメタデータをTF-IDFベクトル化し、作品間のコサイン類似度行列を算出。\n② 協調フィルタリング層：ユーザー×作品の評価履歴行列から嗜好パターンが近いユーザー・作品群の潜在的親和スコアを推定。\n③ 適応型ハイブリッドランキング統合：評価データ密度に応じてコンテンツスコアと協調スコアの重みを調整し、上位N件のパーソナライズ推薦リストを生成。',
      challenges: [
        '評価履歴が疎な作品でのコールドスタート対策：協調フィルタリングが機能しにくい新規・ニッチ作品に対し、メタデータ類似度を補完させることで推薦カバレッジを確保。',
        '推薦の単調化防止と適合度向上：ユーザー行動由来の意外性と作品内容の一貫性をバランス良く統合し、単一手法比で推薦適合度を +20% 改善。',
        '類似度行列のメモリ効率化：疎特徴量の刈り込みと上位近傍キャッシュにより高速なクエリ応答を実現。',
      ],
      impactMetrics: [
        { value: '+20%', label: '単一手法比のレコメンド適合度向上' },
        { value: 'ハイブリッド', label: '協調×コンテンツベース融合設計' },
        { value: '疎データ対応', label: 'コールドスタート耐性の確保' },
      ],
      keyTakeaways: [
        '複数の機械学習シグナルを相補的に組み合わせ、ユーザー体験（適合度・多様性）を引き上げる推薦システム設計を実践。',
        '疎データ時のフォールバックと事前計算キャッシュを取り入れ、実用レスポンスを意識した推論基盤を構築。',
      ],
    },
  },

  'rl-snake': {
    en: {
      overview:
        'Built an autonomous Reinforcement Learning game agent in Python to study sequential decision-making, exploration-vs-exploitation schedules, and reward shaping inside dynamically tightening grid environments.',
      architecture:
        '1) Custom Simulation Environment (`Python`): Step-based grid arena tracking snake body occupancy, directional kinematics, collision detection, and episode telemetry.\n2) Compact State Representation: Compressed high-dimensional board pixels into an informative low-dimensional state vector encoding immediate straight/left/right collision hazards, current heading, and relative target quadrant.\n3) Shaped Reward & Policy Loop: Trained an epsilon-greedy decay RL policy balancing positive goal acquisition rewards, heavy terminal collision penalties, and step-efficiency incentives.',
      challenges: [
        'Self-Trapping Coils at Long Body Lengths: Myopic reward seekers chased food into dead-end body loops; state hazard indicators and tuned discount factors (`gamma`) encouraged safer path trajectories.',
        'Sparse Reward Stalling Early Episodes: Pure terminal rewards caused aimless wandering early in training; progressive epsilon decay and directional reward shaping accelerated convergence.',
        'Evaluating High-Complexity States: Benchmarked win/survival rates across dense late-game board configurations, reaching a 70% win rate.',
      ],
      impactMetrics: [
        { value: '70%', label: 'Win Rate in High-Complexity Scenarios' },
        { value: 'RL Policy', label: 'Epsilon-Scheduled Sequential Agent' },
        { value: 'Compact State', label: 'Fast Hazard + Target Vector Encoding' },
      ],
      keyTakeaways: [
        'Provided hands-on intuition for state-space compression, reward hacking pitfalls, and sequential policy convergence.',
        'Validated agent stability quantitatively across dense late-game board states rather than relying on cherry-picked early episodes.',
      ],
    },
    jp: {
      overview:
        '成長に伴い可動領域が動的に狭まるグリッド環境において、短期的な報酬獲得と長期的な生存ルート確保を両立する自律型強化学習（Reinforcement Learning）ゲームエージェントをPythonで設計・学習させました。',
      architecture:
        '① カスタム環境シミュレータ（`Python`）：車体（ボディ）占有座標、進行方向、衝突判定、エピソード統計を高速ステップ実行するゲーム環境を構築。\n② 低次元状態空間エンコーディング：全ピクセルをそのまま扱うのではなく、「直進・左右の即時衝突リスク」「現在の進行方向」「目標物との相対位置ベクトル」に圧縮した効率的な状態表現を設計。\n③ 報酬シェイピング＆ε-greedy学習ループ：目標到達報酬・衝突ペナルティ・移動効率バランスを調整し、探索率（ε）減衰スケジュールにより方策を収束。',
      challenges: [
        '後半盤面での自己包囲（袋小路）回避：目先のターゲットのみを追うと自身の身体で退路を塞ぐ課題に対し、割引率と危険度状態特徴の設計により長期生存率を改善。',
        '学習初期の報酬スパース性克服：探索率減衰と適切な報酬設計により、ランダム探索からの立ち上がりと収束速度を大幅に改善。',
        '高難度盤面での定量評価：身体が伸びた高密度フェーズでの評価実験を重ね、高難度シナリオで勝率70%を達成。',
      ],
      impactMetrics: [
        { value: '70%', label: '高難度ゲームシナリオでの勝率' },
        { value: '強化学習', label: 'ε減衰スケジュール方策最適化' },
        { value: '状態空間圧縮', label: '危険度＋相対目標ベクトル設計' },
      ],
      keyTakeaways: [
        '強化学習における状態表現設計・報酬設計の重要性と、動的環境での逐次意思決定最適化を実装を通じて体得。',
        '序盤の偶然成功ではなく、可動域が狭まる終盤の高難度盤面における定量勝率でエージェントの安定性を検証。',
      ],
    },
  },

  'cv-suite': {
    en: {
      overview:
        'Developed across the IIT Bombay "Aavhan Unify" Techobyte Fest workshop and dedicated computer-vision studies (`AI_in_Sports_Data_Analytics` & `Computer-Vision-`), this dual repository suite contrasts classical gradient-descriptor vision against convolutional deep learning.',
      architecture:
        '1) Pipeline A — Classical HOG Digit Classifier (`train_digits_hog.py`, `Recognize_digits_hog.py`): Computes Histogram of Oriented Gradients (HOG) edge-orientation histograms over normalized grayscale patches, comparing HOG-featurized classifiers (`classifier.cPickle`) against raw-pixel baselines (`train_digits_normal.py`).\n2) Pipeline B — CNN Face-Mask Detector (`Face_Mask.ipynb`): Processes curated `Mask` vs `No-Mask` training/validation image directories through OpenCV resizing, normalization, and convolutional classification layers.',
      challenges: [
        'Raw Pixels vs. Gradient Descriptors: Demonstrated directly in code why HOG edge-direction histograms outperform raw pixel intensities under stroke thickness and illumination shifts.',
        'Occlusion & Pose Variance in Face-Mask Imagery: Handled partial facial occlusion and varied camera framing across training splits.',
        'Lightweight CPU Portability: Serialized trained classical models for instant sub-millisecond CPU inference where GPUs are unavailable.',
      ],
      impactMetrics: [
        { value: '2 Pipelines', label: 'Classical HOG + Deep CNN Suite' },
        { value: 'IIT Bombay', label: 'Aavhan Unify Techobyte Workshop' },
        { value: 'Sub-ms CPU', label: 'Serialized HOG Descriptor Inference' },
      ],
      keyTakeaways: [
        'Grounded my later Coral TPU edge-vision work by mastering both classical OpenCV feature descriptors and modern CNN pipelines.',
        'Showcased clear empirical benchmarking—knowing when ultra-fast serialized HOG descriptors suffice vs. when deep CNNs are required.',
      ],
    },
    jp: {
      overview:
        'インド工科大学ボンベイ校（IIT Bombay）開催のTechobyte技術ワークショップおよび画像認識研究として、古典的特徴記述子（HOG）と深層学習（CNN）の2つのアプローチを実装・比較したコンピュータビジョン・ケーススタディ群です。',
      architecture:
        '① パイプラインA — HOG特徴量による数字認識（`train_digits_hog.py`, `Recognize_digits_hog.py`）：正規化グレースケール画像から勾配方向ヒストグラム（HOG）を抽出し、生ピクセル入力モデル（`train_digits_normal.py`）との識別性能差を比較検証・シリアライズ化。\n② パイプラインB — CNN顔マスク着用検知（`Face_Mask.ipynb`）：マスク着用／非着用の学習・検証画像セットに対するOpenCV前処理・正規化と畳み込み分類モデルを構築。',
      challenges: [
        '生ピクセル特徴と勾配特徴の定量比較：照明差や線の太さの違いに対し、エッジ方向を捉えるHOG特徴量がなぜ頑健かを同一データセット上で実証。',
        '顔の遮蔽（オクルージョン）と角度変化への対応：マスクによる顔下部の隠蔽を含む多様な撮影条件に対応する前処理を実装。',
        'GPU不要の軽量CPU推論：エッジ端末でも即座に動作する軽量シリアライズ推論フローを確立。',
      ],
      impactMetrics: [
        { value: '2基盤実装', label: '古典HOG特徴量＋CNN深層学習の対比' },
        { value: 'IIT Bombay', label: 'Aavhan Unify Techobyte実践課題' },
        { value: '高速CPU推論', label: 'OpenCV軽量ビジョンパイプライン' },
      ],
      keyTakeaways: [
        '古典的画像処理とディープラーニング双方の特性を理解したことで、後のHydroTekエッジAI開発における最適設計につながりました。',
        '計算資源に応じて軽量HOG特徴量とCNNを適切に使い分けるエンジニアリング判断軸を獲得。',
      ],
    },
  },

  'sports-car-3d': {
    en: {
      overview:
        'Created as a 2-person Computer Graphics & Virtual Reality (CGVR) capstone in Blender, this project combined hard-surface polygonal automotive modeling, physically based shader authoring, HDRI studio lighting, and coupled wheel-suspension physics animation.',
      architecture:
        '1) Hard-Surface Polygonal Mesh Architecture (`Blender` Subdivision Modeling): Modeled aerodynamic coupé body panels, recessed headlight assemblies, brake calipers, and multi-spoke alloy wheels with clean edge-loop topology.\n2) Physically Based Rendering (`Cycles` + Principled BSDF): Authored multi-coat metallic clearcoat car paint, refractive windshield/headlight glass, and brushed metal shaders lit via 32-bit HDRI environment maps + rim spotlights.\n3) Kinematic Rigging & Motion Curve Animation: Coupled wheel angular rotation to forward chassis translation and rigged damped suspension compression across acceleration keyframes.',
      challenges: [
        'Eliminating Surface Pinching on Curved Body Reflections: Automotive metallic clearcoat exposes any mesh topology flaw; maintained clean quad edge loops along wheel arches and hood creases.',
        'Balancing Cycles Photorealism Against Render Time: Tuned ray-bounce depths, denoising, and area-light sampling to achieve crisp reflections without prohibitive per-frame render times.',
        'Physically Believable Acceleration Weight Transfer: Keyframed subtle rear-squat suspension pitch and accurate wheel-circumference rotation ratios.',
      ],
      impactMetrics: [
        { value: 'Cycles PBR', label: 'Ray-Traced Metallic & Glass Shaders' },
        { value: '32-Bit HDRI', label: 'Environmental + Rim Studio Lighting' },
        { value: 'Rigged 3D', label: 'Coupled Wheel & Suspension Kinematics' },
      ],
      keyTakeaways: [
        'Reflects strong 3D spatial reasoning, visual craftsmanship, and appreciation for lighting, motion curves, and rendering optimization.',
        'Completed end-to-end 2-person CGVR delivery from clean quad-mesh topology to physically rigged Cycles animation frames.',
      ],
    },
    jp: {
      overview:
        'コンピュータグラフィックス＆VR（CGVR）キャップストーン（2名共同制作）として、オープンソース3DCG統合環境Blenderを用い、スポーツカーの精密ポリゴン造形・物理ベース質感設定・HDRI照明・サスペンション連動走行アニメーションを制作しました。',
      architecture:
        '① ハードサーフェス3Dモデリング（`Blender` サブディビジョン造形）：空力ボディライン、ヘッドライト内部構造、ホイール・ブレーキ周りを美しいエッジループ・トポロジで精密造形。\n② 物理ベースマテリアル＆HDRI照明（`Cycles` レンダラー）：多層メタリック塗装（クリアコート反射）と屈折ガラスシェーダを設計し、HDRI環境マップとスポットリムライトで立体感を演出。\n③ 運動学リギング＆アニメーション：車体前進距離に応じた正確なタイヤ回転角連動と、加速時の荷重移動を表現するサスペンション伸縮リグを構築。',
      challenges: [
        '曲面メタリック反射の歪み防止：車体塗装の鏡面反射ではわずかなポリゴンの乱れが目立つため、フェンダーやボンネットの四角形メッシュ構造を丁寧に最適化。',
        'Cyclesフォトリアル品質と描画時間の最適化：反射バウンス数・サンプリング数・デノイジングを調整し、現実的なレンダリング時間で高精細なアニメーション出力を実現。',
        '実車らしい重量感と加減速表現：単なる平行移動ではなく、加速時のサスペンション沈み込みと滑らかなイーズ曲線を付与。',
      ],
      impactMetrics: [
        { value: 'Cycles PBR', label: '物理ベース金属・ガラスシェーダ描画' },
        { value: 'HDRI照明', label: '環境光＋リムライト光学設計' },
        { value: '物理リグ', label: '車輪回転・サスペンション連動制御' },
      ],
      keyTakeaways: [
        '3次元空間の幾何学的理解と、イージングや光表現といったUI/UXにも通じるビジュアルクラフトへの高いこだわりを培いました。',
        '2名共同制作にて、メッシュ設計から物理リグ・Cycles最終レンダリングまで一貫した制作パイプラインを完遂。',
      ],
    },
  },
}
