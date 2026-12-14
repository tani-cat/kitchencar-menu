import shopRaw from './shops.json'
import sugiwagon from './menu/sugiwagon.json'
import itawaru from './menu/itawaru.json'
import greenspain from './menu/greenspain.json'
import cafebb from './menu/cafebb.json'
import mamiyado from './menu/mamiyado.json'
import shopstop from './menu/shopstop.json'

type ShopData = {
  id: string;  // ユニークなid
  value: string;  // shopの識別子
  name: string;  // shopの店舗名
  inherit: string[];  // メニューを継承する店舗の識別子
}

type MenuItem = {
  id: string;  // ユニークなid
  name: string;  // メニュー名
  price: number;  // 価格
  description?: string;  // 説明
}

type MenuData = {
  [key: string]: {
    base: MenuItem[],  // 基本メニュー
    option: MenuItem[],  // オプション
    coupon: MenuItem[],  // クーポン
  }
}

// jsonファイルの読み込み: 型適用
const shops = shopRaw as ShopData[];

// jsonファイルの読み込み
const shopMenusRaw: MenuData = {
  sugiwagon,
  itawaru,
  greenspain,
  cafebb,
  mamiyado,
  shopstop,
}

// 店舗共通のメニューを統合
const shopMenus: MenuData = shops.reduce((prev, shop) => {
  prev[shop.value] = shopMenusRaw[shop.value];
  shop.inherit.forEach((shopValue) => {
    prev[shop.value].base = prev[shop.value].base.concat(shopMenusRaw[shopValue].base);
    prev[shop.value].option = prev[shop.value].option.concat(shopMenusRaw[shopValue].option);
    prev[shop.value].coupon = prev[shop.value].coupon.concat(shopMenusRaw[shopValue].coupon);
  });
  return prev;
}, {} as MenuData);

export { type MenuItem, shops, shopMenus }
