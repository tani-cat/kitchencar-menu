import shops from './shops.json'
import sugiwagon from './menu/sugiwagon.json'
import cafebb from './menu/cafebb.json'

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
  cafebb: cafebb,
}

export { type MenuItem, shops, menus }
