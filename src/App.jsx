import React, {
  createContext,
  useContext,
  useReducer,
  useState,
} from 'react';
import {
  ShoppingCart,
  Menu,
  X,
  ChevronRight,
  ChevronLeft,
  Truck,
  Leaf,
  Users,
  Plus,
  Minus,
  Trash2,
  Check,
  CheckCircle2,
  Loader2,
  MapPin,
  Clock,
  ArrowRight,
  Quote,
  Sparkles,
  AlertTriangle,
  Lock,
  Image as ImageIcon,
} from 'lucide-react';

/* -------------------------------------------------------------------------- */
/* ダミーデータ                                                                */
/* -------------------------------------------------------------------------- */

const FARMERS = [
  {
    id: 'f1',
    name: '田中 一郎',
    area: '和歌山県 有田',
    catchphrase: '土づくり一筋、40年。',
    story:
      '有田の山あいで、化学肥料に頼らない土づくりを40年続けてきました。手間を惜しまず育てたみかんは、皮まで香りが違います。孫の代まで続けられる畑を、少しずつ大きくしています。',
  },
  {
    id: 'f2',
    name: '佐藤 花子',
    area: '長野県 松本',
    catchphrase: '朝霧の中で、野菜は目を覚ます。',
    story:
      '標高700mの畑は朝晩の寒暖差が大きく、野菜の甘みがぎゅっと詰まります。毎朝夜明け前から収穫し、その日のうちに発送することを何よりも大切にしています。',
  },
  {
    id: 'f3',
    name: '鈴木 健',
    area: '栃木県 那須',
    catchphrase: '一粒に、一年をかける。',
    story:
      '土壌診断を毎年行い、株ごとに手をかけて育てるいちごは、収穫できる量よりも味を優先しています。数は少なくとも、納得できるものだけを出荷しています。',
  },
];

const PRODUCTS = [
  {
    id: 'p1',
    name: '今週のみかん 3kg',
    price: 3800,
    farmerId: 'f1',
    stock: 4,
    initialStock: 20,
    isLimited: true,
    category: '果物',
    imageAlt: '今週のみかん3kgの写真',
    description:
      '有田の山あいで大切に育てられた、今が旬のみかんです。皮まで香り高く、酸味と甘みのバランスが絶妙な一箱。',
    story:
      '寒暖差の大きい山あいの畑で、じっくりと時間をかけて完熟させています。収穫は熟度を見極めながら手摘みで行い、傷つけないよう一つひとつ丁寧に箱詰めしました。',
    deliveryInfo: 'ご注文から2〜3日以内に発送いたします。',
    storageInfo: '風通しの良い涼しい場所で保存し、なるべくお早めにお召し上がりください。',
  },
  {
    id: 'p2',
    name: '朝採れ野菜セット',
    price: 4500,
    farmerId: 'f2',
    stock: 8,
    initialStock: 25,
    isLimited: true,
    category: '野菜',
    imageAlt: '朝採れ野菜セットの写真',
    description:
      'その日の朝に収穫した季節の野菜を詰め合わせた、旬を丸ごと味わえるセットです。',
    story:
      '標高700mの高原畑で夜明け前から収穫し、その日のうちに発送します。朝露が残るうちに収穫することで、野菜本来の瑞々しさを閉じ込めています。',
    deliveryInfo: 'ご注文確定後、直近の収穫日に合わせて発送いたします。',
    storageInfo: '冷蔵庫の野菜室で保存し、1週間を目安にお召し上がりください。',
  },
  {
    id: 'p3',
    name: '特選いちご',
    price: 5200,
    farmerId: 'f3',
    stock: 2,
    initialStock: 15,
    isLimited: true,
    category: '果物',
    imageAlt: '特選いちごの写真',
    description:
      '一粒ごとに手をかけて育てた、香り高く濃厚な甘さの特選いちごです。',
    story:
      '土壌診断を重ねながら株ごとに手入れをし、収穫量よりも味を優先して育てています。数に限りがあるため、ご注文はお早めにお願いいたします。',
    deliveryInfo: '鮮度を保つため、収穫後すぐに冷蔵便で発送いたします。',
    storageInfo: '到着後は冷蔵保存し、2〜3日以内にお召し上がりください。',
  },
  {
    id: 'p4',
    name: '完熟トマト 2kg',
    price: 3200,
    farmerId: 'f2',
    stock: 12,
    initialStock: 20,
    isLimited: false,
    category: '野菜',
    imageAlt: '完熟トマト2kgの写真',
    description: '木の上でじっくり完熟させた、甘みと酸味が濃いトマトです。',
    story:
      '樹上で色づくのを待ってから収穫するため、市場にはあまり出回らない完熟の味わいです。生でも加熱しても、どちらでも美味しくお召し上がりいただけます。',
    deliveryInfo: 'ご注文から2〜3日以内に発送いたします。',
    storageInfo: '常温で追熟させてから冷蔵保存がおすすめです。',
  },
  {
    id: 'p5',
    name: '旬の葉物野菜セット',
    price: 2800,
    farmerId: 'f1',
    stock: 15,
    initialStock: 20,
    isLimited: false,
    category: '野菜',
    imageAlt: '旬の葉物野菜セットの写真',
    description: 'その時期にもっとも美味しい葉物野菜を組み合わせたセットです。',
    story:
      '化学肥料に頼らない土づくりで育てた葉物は、えぐみが少なく葉先までやわらかいのが特長です。',
    deliveryInfo: 'ご注文から2〜3日以内に発送いたします。',
    storageInfo: '冷蔵庫の野菜室で保存し、なるべくお早めにお召し上がりください。',
  },
  {
    id: 'p6',
    name: '熟成さつまいも 3kg',
    price: 3000,
    farmerId: 'f3',
    stock: 9,
    initialStock: 18,
    isLimited: false,
    category: '野菜',
    imageAlt: '熟成さつまいも3kgの写真',
    description: '収穫後じっくり熟成させ、甘みを引き出したさつまいもです。',
    story:
      '掘りたてをすぐに出荷せず、貯蔵庫で温度管理をしながら数週間熟成させることで、しっとりとした甘さに仕上げています。',
    deliveryInfo: 'ご注文から3〜4日以内に発送いたします。',
    storageInfo: '新聞紙に包み、風通しの良い冷暗所で保存してください。',
  },
];

const findFarmer = (farmerId) => FARMERS.find((f) => f.id === farmerId);
const findProduct = (productId) => PRODUCTS.find((p) => p.id === productId);
const formatPrice = (price) => `¥${price.toLocaleString('ja-JP')}`;

const SHIPPING_FEE = 800;
const FREE_SHIPPING_THRESHOLD = 10000;

/* -------------------------------------------------------------------------- */
/* カート状態管理(Context + useReducer)                                      */
/* -------------------------------------------------------------------------- */

const CartContext = createContext(null);

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { product, quantity } = action.payload;
      const existing = state.items.find((item) => item.id === product.id);
      if (existing) {
        return {
          items: state.items.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          ),
        };
      }
      return {
        items: [
          ...state.items,
          {
            id: product.id,
            name: product.name,
            price: product.price,
            imageAlt: product.imageAlt,
            quantity,
          },
        ],
      };
    }
    case 'REMOVE_ITEM':
      return { items: state.items.filter((item) => item.id !== action.payload.id) };
    case 'UPDATE_QUANTITY':
      return {
        items: state.items.map((item) =>
          item.id === action.payload.id
            ? { ...item, quantity: Math.max(1, action.payload.quantity) }
            : item
        ),
      };
    case 'CLEAR_CART':
      return { items: [] };
    default:
      return state;
  }
}

function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });

  const addItem = (product, quantity) =>
    dispatch({ type: 'ADD_ITEM', payload: { product, quantity } });
  const removeItem = (id) => dispatch({ type: 'REMOVE_ITEM', payload: { id } });
  const updateQuantity = (id, quantity) =>
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity } });
  const clearCart = () => dispatch({ type: 'CLEAR_CART' });

  const totalCount = state.items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const value = {
    items: state.items,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    totalCount,
    subtotal,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart は CartProvider の内部でのみ使用できます');
  return ctx;
}

/* -------------------------------------------------------------------------- */
/* 共通パーツ                                                                  */
/* -------------------------------------------------------------------------- */

function PlaceholderImage({
  label,
  className = '',
  rounded = false,
  bgClassName = 'bg-[#E8E0D4]',
  iconClassName = '',
}) {
  const decorative = !label;
  return (
    <div
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : label}
      aria-hidden={decorative ? 'true' : undefined}
      className={`flex items-center justify-center ${bgClassName} ${
        rounded ? 'rounded-full' : ''
      } ${className}`}
    >
      <ImageIcon
        className={iconClassName || 'h-8 w-8 text-[#2D4A3A]/30'}
        aria-hidden="true"
      />
    </div>
  );
}

function LimitedBadge({ label = '今週限定', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-lg bg-[#D97742] px-2.5 py-1 text-xs font-bold tracking-wide text-white ${className}`}
    >
      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
      {label}
    </span>
  );
}

function StockIndicator({ stock, initialStock }) {
  const percentage = Math.max(0, Math.min(100, Math.round((stock / initialStock) * 100)));
  const isLow = stock <= 3;

  return (
    <div>
      <div className="flex items-baseline justify-between">
        <span className="text-sm text-[#6B685F]">残りわずか</span>
        <span className="text-lg font-bold tabular-nums text-[#D97742]">
          残り {stock} セット
        </span>
      </div>
      <div className="mt-2 h-2 w-full overflow-hidden rounded-lg bg-[#E8E0D4]">
        <div
          className="h-full rounded-lg bg-[#D97742] transition-all"
          style={{ width: `${percentage}%` }}
        />
      </div>
      {isLow && (
        <p className="mt-2 flex items-center gap-1.5 text-sm font-bold text-[#D97742]">
          <AlertTriangle className="h-4 w-4" aria-hidden="true" />
          まもなく完売いたします
        </p>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Header                                                                     */
/* -------------------------------------------------------------------------- */

function Header({ page, onNavigate }) {
  const { totalCount } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { key: 'home', label: 'トップ' },
    { key: 'products', label: '商品一覧' },
  ];

  const handleNavigate = (target) => {
    onNavigate(target);
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#2D4A3A] text-[#FAF7F2] shadow-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <button
          onClick={() => handleNavigate('home')}
          className="font-serif text-xl tracking-wide focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8963E] rounded-lg"
        >
          畑の実り堂
        </button>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <button
              key={item.key}
              onClick={() => handleNavigate(item.key)}
              className={`text-sm tracking-wide transition hover:text-[#B8963E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8963E] rounded-lg ${
                page === item.key ? 'text-[#B8963E]' : 'text-[#FAF7F2]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => handleNavigate('cart')}
            aria-label={`カートを見る(${totalCount}点)`}
            className="relative rounded-lg p-2 transition hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8963E]"
          >
            <ShoppingCart className="h-6 w-6" aria-hidden="true" />
            {totalCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#D97742] text-xs font-bold tabular-nums">
                {totalCount}
              </span>
            )}
          </button>
          <button
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'メニューを閉じる' : 'メニューを開く'}
            aria-expanded={menuOpen}
            className="rounded-lg p-2 transition hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8963E] md:hidden"
          >
            {menuOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="border-t border-white/10 px-4 pb-4 md:hidden">
          {navItems.map((item) => (
            <button
              key={item.key}
              onClick={() => handleNavigate(item.key)}
              className={`block w-full rounded-lg px-2 py-3 text-left text-sm tracking-wide transition hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8963E] ${
                page === item.key ? 'text-[#B8963E]' : 'text-[#FAF7F2]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}

/* -------------------------------------------------------------------------- */
/* トップページ セクション群                                                    */
/* -------------------------------------------------------------------------- */

function Hero({ onNavigate }) {
  return (
    <section className="relative">
      <PlaceholderImage
        label="朝霧に包まれた畑の風景"
        className="aspect-[4/5] w-full sm:aspect-[16/9]"
        bgClassName="bg-[#2D4A3A]"
        iconClassName="h-16 w-16 text-[#FAF7F2]/30"
      />
      <div className="absolute inset-0 bg-[#2B2B26]/30" aria-hidden="true" />
      <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-[#FAF7F2]">
        <h1 className="font-serif text-4xl tracking-wide sm:text-5xl">
          畑から、まっすぐ。
        </h1>
        <p className="mt-4 max-w-md font-serif text-base tracking-wide sm:text-lg">
          近しい生産者が育てた、今だけの味わいを。
        </p>
        <button
          onClick={() => onNavigate('products')}
          className="mt-10 inline-flex items-center gap-2 rounded-lg bg-[#D97742] px-8 py-3.5 text-sm font-bold tracking-wide text-white shadow-sm transition hover:bg-[#c1682f] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          今週の逸品を見る
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}

function ConceptSection() {
  const concepts = [
    {
      icon: Truck,
      title: '朝採れ直送',
      desc: 'その日の朝に収穫したものだけを、鮮度そのままにお届けします。',
    },
    {
      icon: Leaf,
      title: '栽培のこだわり',
      desc: '土づくりから見直し、化学肥料に頼らない栽培を続けています。',
    },
    {
      icon: Users,
      title: '顔の見える生産者',
      desc: '誰が、どんな想いで育てたのか。物語ごとお届けします。',
    },
  ];

  return (
    <section className="bg-[#FAF7F2] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-center font-serif text-2xl tracking-wide text-[#2D4A3A] sm:text-3xl">
          3つのお約束
        </h2>
        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3">
          {concepts.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#E8E0D4]">
                <Icon className="h-7 w-7 text-[#2D4A3A]" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-serif text-lg tracking-wide text-[#2D4A3A]">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#6B685F]">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WeeklyPickSection({ onSelectProduct }) {
  const picks = PRODUCTS.filter((p) => p.isLimited).slice(0, 2);

  return (
    <section className="bg-[#E8E0D4] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <span className="font-serif text-sm tracking-[0.3em] text-[#B8963E]">
            WEEKLY PICK
          </span>
          <h2 className="mt-2 font-serif text-2xl tracking-wide text-[#2D4A3A] sm:text-3xl">
            今週の逸品
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {picks.map((product) => {
            const farmer = findFarmer(product.farmerId);
            return (
              <button
                key={product.id}
                onClick={() => onSelectProduct(product.id)}
                className="group text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D4A3A] rounded-lg"
              >
                <div className="relative overflow-hidden rounded-lg bg-white shadow-sm">
                  <PlaceholderImage
                    label={product.imageAlt}
                    className="aspect-[4/3] w-full transition duration-300 group-hover:scale-[1.02]"
                  />
                  <LimitedBadge className="absolute left-3 top-3" />
                </div>
                <div className="mt-4 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-lg tracking-wide text-[#2D4A3A]">
                      {product.name}
                    </h3>
                    <p className="mt-1 text-sm text-[#6B685F]">{farmer.name} さん</p>
                  </div>
                  <p className="whitespace-nowrap text-xl font-bold tabular-nums text-[#2B2B26]">
                    {formatPrice(product.price)}
                  </p>
                </div>
                <p className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-[#2D4A3A] group-hover:text-[#D97742]">
                  詳しく見る
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FarmerStoryModal({ farmer, onClose }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#2B2B26]/50 p-0 sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="farmer-story-title"
      onClick={onClose}
    >
      <div
        className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-t-lg bg-[#FAF7F2] p-8 shadow-sm sm:rounded-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm text-[#6B685F]">{farmer.area}</p>
            <h3 id="farmer-story-title" className="mt-1 font-serif text-xl tracking-wide text-[#2D4A3A]">
              {farmer.name}
            </h3>
          </div>
          <button
            onClick={onClose}
            aria-label="閉じる"
            className="rounded-lg p-1.5 text-[#6B685F] transition hover:bg-[#E8E0D4] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D4A3A]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <Quote className="mt-6 h-6 w-6 text-[#B8963E]" aria-hidden="true" />
        <p className="mt-3 text-sm leading-loose text-[#2B2B26]">{farmer.story}</p>
      </div>
    </div>
  );
}

function FarmerSection() {
  const [activeFarmer, setActiveFarmer] = useState(null);

  return (
    <section className="bg-[#FAF7F2] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-center font-serif text-2xl tracking-wide text-[#2D4A3A] sm:text-3xl">
          生産者のご紹介
        </h2>
        <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-3">
          {FARMERS.map((farmer) => (
            <div key={farmer.id} className="text-center">
              <PlaceholderImage
                label={`${farmer.name}さんの写真`}
                rounded
                className="mx-auto h-24 w-24"
                iconClassName="h-9 w-9 text-[#2D4A3A]/30"
              />
              <h3 className="mt-4 font-serif text-lg tracking-wide text-[#2D4A3A]">
                {farmer.name}
              </h3>
              <p className="mt-1 text-xs text-[#6B685F]">{farmer.area}</p>
              <p className="mt-3 text-sm leading-relaxed text-[#2B2B26]">
                「{farmer.catchphrase}」
              </p>
              <button
                onClick={() => setActiveFarmer(farmer)}
                className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-[#2D4A3A] underline decoration-[#B8963E] underline-offset-4 transition hover:text-[#B8963E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D4A3A] rounded-lg"
              >
                ストーリーを読む
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      </div>
      {activeFarmer && (
        <FarmerStoryModal farmer={activeFarmer} onClose={() => setActiveFarmer(null)} />
      )}
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#2D4A3A] py-12 text-[#FAF7F2]">
      <div className="mx-auto max-w-6xl px-6 text-center">
        <p className="font-serif text-lg tracking-wide">畑の実り堂</p>
        <nav className="mt-6 flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm">
          <a href="#" className="transition hover:text-[#B8963E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8963E] rounded-lg">
            特定商取引法に基づく表記
          </a>
          <a href="#" className="transition hover:text-[#B8963E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8963E] rounded-lg">
            プライバシーポリシー
          </a>
          <a href="#" className="transition hover:text-[#B8963E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8963E] rounded-lg">
            お問い合わせ
          </a>
        </nav>
        <p className="mt-8 text-xs text-[#FAF7F2]/60">
          &copy; 2026 畑の実り堂. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

/* -------------------------------------------------------------------------- */
/* 商品一覧・詳細                                                              */
/* -------------------------------------------------------------------------- */

function ProductCard({ product, onSelect }) {
  const farmer = findFarmer(product.farmerId);

  return (
    <button
      onClick={() => onSelect(product.id)}
      className="group text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D4A3A] rounded-lg"
    >
      <div className="relative overflow-hidden rounded-lg bg-[#E8E0D4] shadow-sm">
        <PlaceholderImage
          label={product.imageAlt}
          className="aspect-square w-full transition duration-300 group-hover:scale-[1.02]"
        />
        {product.isLimited && <LimitedBadge className="absolute left-2 top-2" />}
        {product.stock <= 3 && (
          <span className="absolute bottom-2 right-2 rounded-lg bg-[#2B2B26]/80 px-2 py-1 text-xs font-bold text-white">
            残り{product.stock}セット
          </span>
        )}
      </div>
      <div className="mt-3">
        <h3 className="font-serif text-base tracking-wide text-[#2D4A3A]">
          {product.name}
        </h3>
        <p className="mt-1 text-xs text-[#6B685F]">{farmer.name} さん</p>
        <p className="mt-1.5 text-lg font-bold tabular-nums text-[#2B2B26]">
          {formatPrice(product.price)}
          <span className="ml-1 text-xs font-normal text-[#6B685F]">税込</span>
        </p>
      </div>
    </button>
  );
}

function ProductGrid({ onSelectProduct }) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
      <h1 className="font-serif text-2xl tracking-wide text-[#2D4A3A] sm:text-3xl">
        商品一覧
      </h1>
      <p className="mt-2 text-sm text-[#6B685F]">
        近しい生産者が育てた、旬の恵みをお届けします。
      </p>
      <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3">
        {PRODUCTS.map((product) => (
          <ProductCard key={product.id} product={product} onSelect={onSelectProduct} />
        ))}
      </div>
    </section>
  );
}

function ProductDetail({ productId, onNavigate, onBack }) {
  const product = findProduct(productId);
  const [quantity, setQuantity] = useState(1);
  const [thumbIndex, setThumbIndex] = useState(0);
  const { addItem } = useCart();

  if (!product) {
    return (
      <section className="mx-auto max-w-3xl px-6 py-24 text-center">
        <p className="text-[#6B685F]">商品が見つかりませんでした。</p>
        <button
          onClick={() => onNavigate('products')}
          className="mt-6 inline-flex items-center gap-1 text-sm font-bold text-[#2D4A3A] underline underline-offset-4"
        >
          商品一覧へ戻る
        </button>
      </section>
    );
  }

  const farmer = findFarmer(product.farmerId);
  const thumbnails = [0, 1, 2];

  const handleAddToCart = () => {
    addItem(product, quantity);
    onNavigate('cart');
  };

  return (
    <section className="mx-auto max-w-6xl px-6 py-8 pb-28 sm:py-12 sm:pb-12">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-1 text-sm text-[#6B685F] transition hover:text-[#2D4A3A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D4A3A] rounded-lg"
      >
        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        商品一覧へ戻る
      </button>

      <div className="mt-6 grid grid-cols-1 gap-10 md:grid-cols-2">
        <div>
          <PlaceholderImage
            label={product.imageAlt}
            className="aspect-[4/3] w-full rounded-lg"
            iconClassName="h-12 w-12 text-[#2D4A3A]/30"
          />
          <div className="mt-3 flex gap-3">
            {thumbnails.map((i) => (
              <button
                key={i}
                onClick={() => setThumbIndex(i)}
                aria-label={`写真${i + 1}を表示`}
                className={`overflow-hidden rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D4A3A] ${
                  thumbIndex === i ? 'ring-2 ring-[#2D4A3A]' : ''
                }`}
              >
                <PlaceholderImage
                  label=""
                  className="h-16 w-16"
                  iconClassName="h-5 w-5 text-[#2D4A3A]/30"
                />
              </button>
            ))}
          </div>
        </div>

        <div>
          {product.isLimited && <LimitedBadge />}
          <h1 className="mt-3 font-serif text-2xl tracking-wide text-[#2D4A3A]">
            {product.name}
          </h1>
          <p className="mt-1 text-sm text-[#6B685F]">生産者:{farmer.name} さん({farmer.area})</p>
          <p className="mt-4 text-2xl font-bold tabular-nums text-[#2B2B26]">
            {formatPrice(product.price)}
            <span className="ml-1 text-sm font-normal text-[#6B685F]">税込</span>
          </p>

          <p className="mt-6 text-sm leading-relaxed text-[#2B2B26]">{product.description}</p>

          <div className="mt-6 rounded-lg bg-[#E8E0D4] p-5">
            <StockIndicator stock={product.stock} initialStock={product.initialStock} />
          </div>

          <div className="mt-6 space-y-3 rounded-lg border border-[#E8E0D4] p-5 text-sm">
            <p className="flex items-start gap-2 text-[#2B2B26]">
              <Truck className="mt-0.5 h-4 w-4 shrink-0 text-[#2D4A3A]" aria-hidden="true" />
              {product.deliveryInfo}
            </p>
            <p className="flex items-start gap-2 text-[#2B2B26]">
              <Leaf className="mt-0.5 h-4 w-4 shrink-0 text-[#2D4A3A]" aria-hidden="true" />
              {product.storageInfo}
            </p>
          </div>

          <div className="mt-8">
            <h2 className="font-serif text-lg tracking-wide text-[#2D4A3A]">こだわりストーリー</h2>
            <p className="mt-2 text-sm leading-loose text-[#2B2B26]">{product.story}</p>
          </div>

          <div className="mt-8 hidden items-center gap-4 sm:flex">
            <QuantitySelector quantity={quantity} onChange={setQuantity} />
            <button
              onClick={handleAddToCart}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#2D4A3A] px-6 py-3.5 text-sm font-bold tracking-wide text-white transition hover:bg-[#243c2f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D4A3A]"
            >
              <ShoppingCart className="h-4 w-4" aria-hidden="true" />
              カートに入れる
            </button>
          </div>
        </div>
      </div>

      {/* モバイル用 sticky bottom bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 border-t border-[#E8E0D4] bg-[#FAF7F2] p-4 shadow-sm sm:hidden">
        <QuantitySelector quantity={quantity} onChange={setQuantity} compact />
        <button
          onClick={handleAddToCart}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#2D4A3A] px-4 py-3 text-sm font-bold tracking-wide text-white transition hover:bg-[#243c2f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D4A3A]"
        >
          <ShoppingCart className="h-4 w-4" aria-hidden="true" />
          カートに入れる
        </button>
      </div>
    </section>
  );
}

function QuantitySelector({ quantity, onChange, compact = false }) {
  return (
    <div
      className={`flex items-center rounded-lg border border-[#E8E0D4] ${compact ? 'shrink-0' : ''}`}
    >
      <button
        onClick={() => onChange(Math.max(1, quantity - 1))}
        aria-label="数量を減らす"
        className="p-3 text-[#2D4A3A] transition hover:bg-[#E8E0D4] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D4A3A]"
      >
        <Minus className="h-4 w-4" aria-hidden="true" />
      </button>
      <span className="w-8 text-center text-sm font-bold tabular-nums" aria-live="polite">
        {quantity}
      </span>
      <button
        onClick={() => onChange(quantity + 1)}
        aria-label="数量を増やす"
        className="p-3 text-[#2D4A3A] transition hover:bg-[#E8E0D4] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D4A3A]"
      >
        <Plus className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* カート                                                                     */
/* -------------------------------------------------------------------------- */

function CartItem({ item }) {
  const { updateQuantity, removeItem } = useCart();

  return (
    <li className="flex gap-4 border-b border-[#E8E0D4] py-5">
      <PlaceholderImage
        label={item.imageAlt}
        className="h-20 w-20 shrink-0 rounded-lg"
        iconClassName="h-6 w-6 text-[#2D4A3A]/30"
      />
      <div className="flex flex-1 flex-col justify-between">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-serif text-sm tracking-wide text-[#2D4A3A] sm:text-base">
            {item.name}
          </h3>
          <button
            onClick={() => removeItem(item.id)}
            aria-label={`${item.name}をカートから削除`}
            className="shrink-0 rounded-lg p-1.5 text-[#6B685F] transition hover:bg-[#E8E0D4] hover:text-[#D97742] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D4A3A]"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <div className="flex items-end justify-between">
          <QuantitySelector
            quantity={item.quantity}
            onChange={(q) => updateQuantity(item.id, q)}
            compact
          />
          <p className="text-sm font-bold tabular-nums text-[#2B2B26]">
            {formatPrice(item.price * item.quantity)}
          </p>
        </div>
      </div>
    </li>
  );
}

function CartView({ onNavigate }) {
  const { items, subtotal } = useCart();
  const shipping = items.length === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <section className="mx-auto flex max-w-lg flex-col items-center px-6 py-24 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#E8E0D4]">
          <ShoppingCart className="h-8 w-8 text-[#2D4A3A]" aria-hidden="true" />
        </div>
        <h1 className="mt-6 font-serif text-xl tracking-wide text-[#2D4A3A]">
          カートは空です
        </h1>
        <p className="mt-2 text-sm text-[#6B685F]">
          旬の恵みが、あなたのご注文をお待ちしています。
        </p>
        <button
          onClick={() => onNavigate('products')}
          className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#2D4A3A] px-8 py-3.5 text-sm font-bold tracking-wide text-white transition hover:bg-[#243c2f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D4A3A]"
        >
          商品を見にいく
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="font-serif text-2xl tracking-wide text-[#2D4A3A]">カート</h1>
      <ul className="mt-8">
        {items.map((item) => (
          <CartItem key={item.id} item={item} />
        ))}
      </ul>

      <div className="mt-8 space-y-3 rounded-lg bg-[#E8E0D4] p-6">
        <div className="flex justify-between text-sm text-[#2B2B26]">
          <span>小計</span>
          <span className="tabular-nums">{formatPrice(subtotal)}</span>
        </div>
        <div className="flex justify-between text-sm text-[#2B2B26]">
          <span>送料</span>
          <span className="tabular-nums">{shipping === 0 ? '無料' : formatPrice(shipping)}</span>
        </div>
        <div className="flex justify-between border-t border-[#2B2B26]/10 pt-3 text-base font-bold text-[#2B2B26]">
          <span>合計</span>
          <span className="tabular-nums">{formatPrice(total)}</span>
        </div>
      </div>

      <button
        onClick={() => onNavigate('checkout')}
        className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#2D4A3A] px-8 py-3.5 text-sm font-bold tracking-wide text-white transition hover:bg-[#243c2f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D4A3A]"
      >
        ご注文手続きへ
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 注文確認・決済                                                              */
/* -------------------------------------------------------------------------- */

function OrderSummary({ items, subtotal, shipping, total }) {
  return (
    <div className="rounded-lg bg-[#E8E0D4] p-6">
      <h2 className="font-serif text-lg tracking-wide text-[#2D4A3A]">ご注文内容</h2>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item.id} className="flex justify-between text-sm text-[#2B2B26]">
            <span>
              {item.name}
              <span className="ml-1 text-[#6B685F]">×{item.quantity}</span>
            </span>
            <span className="tabular-nums">{formatPrice(item.price * item.quantity)}</span>
          </li>
        ))}
      </ul>
      <div className="mt-4 space-y-2 border-t border-[#2B2B26]/10 pt-4 text-sm text-[#2B2B26]">
        <div className="flex justify-between">
          <span>小計</span>
          <span className="tabular-nums">{formatPrice(subtotal)}</span>
        </div>
        <div className="flex justify-between">
          <span>送料</span>
          <span className="tabular-nums">{shipping === 0 ? '無料' : formatPrice(shipping)}</span>
        </div>
        <div className="flex justify-between text-base font-bold">
          <span>合計</span>
          <span className="tabular-nums">{formatPrice(total)}</span>
        </div>
      </div>
    </div>
  );
}

function StripeCheckoutButton({ amount, items, onComplete }) {
  const [isLoading, setIsLoading] = useState(false);

  const handleClick = () => {
    setIsLoading(true);
    // TODO: Stripe Checkout Session APIをここで呼び出す
    console.log('注文処理:', { amount, items });
    setTimeout(() => {
      setIsLoading(false);
      onComplete();
    }, 1200);
  };

  return (
    <button
      onClick={handleClick}
      disabled={isLoading}
      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#2D4A3A] px-8 py-4 text-sm font-bold tracking-wide text-white transition hover:bg-[#243c2f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D4A3A] disabled:cursor-not-allowed disabled:opacity-70"
    >
      {isLoading ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          決済処理中です...
        </>
      ) : (
        <>
          <Lock className="h-4 w-4" aria-hidden="true" />
          {formatPrice(amount)} を安全に支払う
        </>
      )}
    </button>
  );
}

function CheckoutForm({ onNavigate }) {
  const { items, subtotal, clearCart } = useCart();
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;

  const [form, setForm] = useState({
    name: '',
    postalCode: '',
    address: '',
    phone: '',
    email: '',
    deliveryDate: '',
    deliveryTime: '',
  });

  const handleChange = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleComplete = () => {
    clearCart();
    onNavigate('complete');
  };

  return (
    <section className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="font-serif text-2xl tracking-wide text-[#2D4A3A]">ご注文手続き</h1>

      <div className="mt-8 grid grid-cols-1 gap-10 md:grid-cols-5">
        <form className="space-y-6 md:col-span-3" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label htmlFor="name" className="block text-sm font-bold text-[#2B2B26]">
              お名前
            </label>
            <input
              id="name"
              type="text"
              required
              value={form.name}
              onChange={handleChange('name')}
              className="mt-2 w-full rounded-lg border border-[#E8E0D4] bg-white px-4 py-3 text-sm text-[#2B2B26] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D4A3A]"
              placeholder="山田 太郎"
            />
          </div>

          <div>
            <label htmlFor="postalCode" className="block text-sm font-bold text-[#2B2B26]">
              郵便番号
            </label>
            <input
              id="postalCode"
              type="text"
              required
              value={form.postalCode}
              onChange={handleChange('postalCode')}
              className="mt-2 w-full rounded-lg border border-[#E8E0D4] bg-white px-4 py-3 text-sm text-[#2B2B26] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D4A3A]"
              placeholder="123-4567"
            />
          </div>

          <div>
            <label htmlFor="address" className="block text-sm font-bold text-[#2B2B26]">
              ご住所
            </label>
            <input
              id="address"
              type="text"
              required
              value={form.address}
              onChange={handleChange('address')}
              className="mt-2 w-full rounded-lg border border-[#E8E0D4] bg-white px-4 py-3 text-sm text-[#2B2B26] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D4A3A]"
              placeholder="東京都千代田区〇〇1-2-3"
            />
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm font-bold text-[#2B2B26]">
              電話番号
            </label>
            <input
              id="phone"
              type="tel"
              required
              value={form.phone}
              onChange={handleChange('phone')}
              className="mt-2 w-full rounded-lg border border-[#E8E0D4] bg-white px-4 py-3 text-sm text-[#2B2B26] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D4A3A]"
              placeholder="090-1234-5678"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-bold text-[#2B2B26]">
              メールアドレス
            </label>
            <input
              id="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange('email')}
              className="mt-2 w-full rounded-lg border border-[#E8E0D4] bg-white px-4 py-3 text-sm text-[#2B2B26] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D4A3A]"
              placeholder="taro@example.com"
            />
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="deliveryDate" className="flex items-center gap-1.5 text-sm font-bold text-[#2B2B26]">
                <Clock className="h-4 w-4" aria-hidden="true" />
                お届け希望日
              </label>
              <select
                id="deliveryDate"
                value={form.deliveryDate}
                onChange={handleChange('deliveryDate')}
                className="mt-2 w-full rounded-lg border border-[#E8E0D4] bg-white px-4 py-3 text-sm text-[#2B2B26] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D4A3A]"
              >
                <option value="">指定なし</option>
                <option value="2026-08-11">2026年8月11日(火)</option>
                <option value="2026-08-12">2026年8月12日(水)</option>
                <option value="2026-08-13">2026年8月13日(木)</option>
              </select>
            </div>
            <div>
              <label htmlFor="deliveryTime" className="flex items-center gap-1.5 text-sm font-bold text-[#2B2B26]">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                お届け希望時間
              </label>
              <select
                id="deliveryTime"
                value={form.deliveryTime}
                onChange={handleChange('deliveryTime')}
                className="mt-2 w-full rounded-lg border border-[#E8E0D4] bg-white px-4 py-3 text-sm text-[#2B2B26] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D4A3A]"
              >
                <option value="">指定なし</option>
                <option value="morning">午前中</option>
                <option value="14-16">14:00〜16:00</option>
                <option value="18-20">18:00〜20:00</option>
              </select>
            </div>
          </div>
        </form>

        <div className="space-y-6 md:col-span-2">
          <OrderSummary items={items} subtotal={subtotal} shipping={shipping} total={total} />
          <StripeCheckoutButton amount={total} items={items} onComplete={handleComplete} />
        </div>
      </div>
    </section>
  );
}

function OrderComplete({ onNavigate }) {
  return (
    <section className="mx-auto flex max-w-lg flex-col items-center px-6 py-24 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#2D4A3A]">
        <CheckCircle2 className="h-9 w-9 text-[#FAF7F2]" aria-hidden="true" />
      </div>
      <h1 className="mt-6 font-serif text-2xl tracking-wide text-[#2D4A3A]">
        ご注文ありがとうございました
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-[#6B685F]">
        生産者が心を込めて、収穫・発送いたします。
        <br />
        お届けまで今しばらくお待ちください。
      </p>
      <button
        onClick={() => onNavigate('home')}
        className="mt-10 inline-flex items-center gap-2 rounded-lg bg-[#2D4A3A] px-8 py-3.5 text-sm font-bold tracking-wide text-white transition hover:bg-[#243c2f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D4A3A]"
      >
        <Check className="h-4 w-4" aria-hidden="true" />
        トップページへ戻る
      </button>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* App 本体                                                                    */
/* -------------------------------------------------------------------------- */

function AppShell() {
  const [page, setPage] = useState('home');
  const [selectedProductId, setSelectedProductId] = useState(null);

  const handleNavigate = (target) => {
    setPage(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectProduct = (productId) => {
    setSelectedProductId(productId);
    setPage('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] font-sans text-[#2B2B26]">
      {page !== 'complete' && <Header page={page} onNavigate={handleNavigate} />}

      {page === 'home' && (
        <>
          <Hero onNavigate={handleNavigate} />
          <ConceptSection />
          <WeeklyPickSection onSelectProduct={handleSelectProduct} />
          <FarmerSection />
        </>
      )}

      {page === 'products' && <ProductGrid onSelectProduct={handleSelectProduct} />}

      {page === 'detail' && (
        <ProductDetail
          productId={selectedProductId}
          onNavigate={handleNavigate}
          onBack={() => handleNavigate('products')}
        />
      )}

      {page === 'cart' && <CartView onNavigate={handleNavigate} />}

      {page === 'checkout' && <CheckoutForm onNavigate={handleNavigate} />}

      {page === 'complete' && <OrderComplete onNavigate={handleNavigate} />}

      {page !== 'complete' && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <AppShell />
    </CartProvider>
  );
}
