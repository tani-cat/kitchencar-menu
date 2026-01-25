import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectTrigger, SelectValue, SelectLabel, SelectContent, SelectItem, SelectGroup } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { shops, shopMenus } from "@/data";
import { MultiPanel, SinglePanel } from "@/modules/panel";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Car, ShoppingCart, Utensils } from "lucide-react";
import { Button } from "@/components/ui/button";

const options = [
  { value: "base", label: "基本メニュー" },
  { value: "option", label: "オプション" },
  { value: "coupon", label: "クーポン" },
]

export default function Home() {
  const [shop, setShop] = useState(shops[0].value);
  const [baseMenu, setBaseMenu] = useState<string | null>(null);
  const [optionSet, setOptionSet] = useState<Set<string>>(new Set());
  const [couponSet, setCouponSet] = useState<Set<string>>(new Set());
  const [tab, setTab] = useState("base");
  
  const totalPrice = useMemo(() => {
    let value = 0;
    // baseMenu
    if (baseMenu) {
      value += shopMenus[shop]?.base.find(item => item.id === baseMenu)?.price || 0;
    }
    // optionSet
    shopMenus[shop]?.option.forEach((menuItem) => {
      if (optionSet.has(menuItem.id)) {
        value += menuItem.price;
      }
    });
    // couponSet
    shopMenus[shop]?.coupon.forEach((menuItem) => {
      if (couponSet.has(menuItem.id)) {
        value += menuItem.price;
      }
    });
    return value >= 0 ? value : 0;
  }, [shop, baseMenu, optionSet, couponSet]);

  return (
    <div >
      <Card className="py-4 mb-4 mx-auto max-w-md gap-2">
        <CardHeader >
          <CardTitle className="text-lg font-semibold">
            <Car className="inline mb-1 mr-2" />
            キッチンカーを選ぶ
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Select value={shop} onValueChange={setShop}>
            <SelectTrigger id="shop" className="w-full min-w-0">
              <SelectValue placeholder="店舗を選択" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>店舗</SelectLabel>
                {shops.map((shop) => (
                  <SelectItem key={shop.id} value={shop.value}>{shop.name}</SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      <Card className="py-4 mb-4 gap-2">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">
            <Utensils className="inline mb-1 mr-2" />
            メニューを選ぶ
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs value={tab} onValueChange={setTab} className="w-full">
            {/* mobile */}
            <div className="sm:hidden">
              <div className="mb-3">
                <a href="#result" className="text-sm text-blue-500 hover:underline">ここをクリックして金額を確認</a>
              </div>
              <Select value={tab} onValueChange={setTab}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="" />
                </SelectTrigger>
                <SelectContent>
                  {options.map((option) => (
                    <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            {/* sm+ */}
            <div className="hidden sm:block">
              <TabsList className="w-full justify-start overflow-x-auto">
                {options.map((option) => (
                  <TabsTrigger key={option.value} value={option.value}>{option.label}</TabsTrigger>
                ))}
              </TabsList>
            </div>
            <TabsContent value="base">
              <Label className="text-muted-foreground my-4">1つだけ選択できます。</Label>
              <div className="grid lg:grid-cols-3 gap-2">
                {shop && shopMenus[shop]?.base.map((menuItem, index) => (
                  <SinglePanel key={index} menuItem={menuItem} selectedItem={baseMenu} setSelectedItem={setBaseMenu} />
                ))}
              </div>
            </TabsContent>
            <TabsContent value="option">
              <Label className="text-muted-foreground my-4">{shopMenus[shop]?.option.length ? "オプションは複数選択できます。" : "追加できるオプションはありません。"}</Label>
              <div className="grid lg:grid-cols-3 gap-2">
                {shop && shopMenus[shop]?.option.map((menuItem, index) => (
                  <MultiPanel key={index} menuItem={menuItem} selectedItem={optionSet} setSelectedItem={setOptionSet} />
                ))}
              </div>
            </TabsContent>
            <TabsContent value="coupon">
              <Label className="text-muted-foreground my-4">{shopMenus[shop]?.coupon.length ? "クーポンは複数選択できます。" : "利用できるクーポンはありません。"}</Label>
              <div className="grid lg:grid-cols-3 gap-2">
                {shop && shopMenus[shop]?.coupon.map((menuItem, index) => (
                  <MultiPanel key={index} menuItem={menuItem} selectedItem={couponSet} setSelectedItem={setCouponSet} />
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      <Card className="py-4 max-w-md mx-auto gap-2">
        <CardHeader>
          <CardTitle className="text-lg font-semibold" id="result">
            <ShoppingCart className="inline mb-1 mr-2" />
            選択内容
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>メニュー</TableHead>
                <TableHead className="text-end">価格</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {baseMenu && (() => {
                const menuItem = shopMenus[shop!].base.find(item => item.id === baseMenu)!;
                return (
                  <TableRow>
                    <TableCell className="text-start">{menuItem.name}</TableCell>
                    <TableCell className="text-end">{menuItem.price.toLocaleString()}円</TableCell>
                  </TableRow>
                );
              })()}
              {[...optionSet].map((optionId) => {
                const menuItem = shopMenus[shop!].option.find(item => item.id === optionId)!;
                return (
                  <TableRow key={optionId}>
                    <TableCell className="text-start">{menuItem.name}</TableCell>
                    <TableCell
                     className={cn(
                       "text-end",
                        menuItem.price > 0 ? "" : "text-red-500"
                     )}
                    >
                      {menuItem.price.toLocaleString()}円
                     </TableCell>
                  </TableRow>
                );
              })}
              {[...couponSet].map((couponId) => {
                const menuItem = shopMenus[shop!].coupon.find(item => item.id === couponId)!;
                return (
                  <TableRow key={couponId}>
                    <TableCell className="text-start">{menuItem.name}</TableCell>
                    <TableCell
                      className={cn(
                        "text-end",
                        menuItem.price > 0 ? "" : "text-red-500"
                      )}
                    >
                      {menuItem.price.toLocaleString()}円
                    </TableCell>
                  </TableRow>
                );
              })}

            </TableBody>
          </Table>
          <Label className="my-2 font-semibold text-md lg:text-lg">合計: {totalPrice.toLocaleString()}円</Label>
          <div>
            <Button variant="default" className="bg-white border border-red-500 text-red-500 hover:bg-red-500 hover:text-white active:bg-red-700 active:border-red-700" onClick={() => {
              setBaseMenu(null);
              setOptionSet(new Set());
              setCouponSet(new Set());
              setTab("base");
            }}>選択をクリアする</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
