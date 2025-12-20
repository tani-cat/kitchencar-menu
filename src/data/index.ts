import shops from './shops.json'
import sugiwagon from './menu/sugiwagon.json'

type MenuItem = {
  id: string;
  name: string;
  price: number;
  description?: string;
}

type MenuData = {
  [key: string]: {
    base: MenuItem[],
    option: MenuItem[],
    coupon: MenuItem[],
  }
}

const menus: MenuData = {
  sugiwagon: sugiwagon,
}

export { type MenuItem, shops, menus }
