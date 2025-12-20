import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectTrigger, SelectValue, SelectLabel, SelectContent, SelectItem, SelectGroup } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { shops, menus } from "@/data";
import { MultiPanel, SinglePanel } from "@/modules/panel";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Car, ShoppingCart, Utensils } from "lucide-react";

export default function Home() {
  const [shop, setShop] = useState(shops[0].value);
  const [baseMenu, setBaseMenu] = useState<string | null>(null);
  const [optionSet, setOptionSet] = useState<Set<string>>(new Set());
  const [couponSet, setCouponSet] = useState<Set<string>>(new Set());
  
  const totalPrice = useMemo(() => {
    let value = 0;
    // baseMenu
    if (baseMenu) {
      value += menus[shop]?.base.find(item => item.id === baseMenu)?.price || 0;
    }
    // optionSet
    menus[shop]?.option.forEach((menuItem) => {
      if (optionSet.has(menuItem.id)) {
        value += menuItem.price;
      }
    });
    // couponSet
    menus[shop]?.coupon.forEach((menuItem) => {
      if (couponSet.has(menuItem.id)) {
        value += menuItem.price;
      }
    });
    return value >= 0 ? value : 0;
  }, [shop, baseMenu, optionSet, couponSet]);

  return (
    <div >
      <Card className="p-4 mb-4">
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

      <Card className="p-4 mb-4">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">
            <Utensils className="inline mb-1 mr-2" />
            メニューを選ぶ
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="base">
            <TabsList>
              <TabsTrigger value="base">基本メニュー</TabsTrigger>
              <TabsTrigger value="option">オプション</TabsTrigger>
              <TabsTrigger value="coupon">クーポン</TabsTrigger>
            </TabsList>
            <TabsContent value="base">
              <Label className="text-muted-foreground my-4">1つだけ選択できます。</Label>
              <div className="grid lg:grid-cols-3 gap-2">
                {shop && menus[shop]?.base.map((menuItem, index) => (
                  <SinglePanel key={index} menuItem={menuItem} selectedItem={baseMenu} setSelectedItem={setBaseMenu} />
                ))}
              </div>
            </TabsContent>
            <TabsContent value="option">
              <Label className="text-muted-foreground my-4">複数選択できます。</Label>
              <div className="grid lg:grid-cols-3 gap-2">
                {shop && menus[shop]?.option.map((menuItem, index) => (
                  <MultiPanel key={index} menuItem={menuItem} selectedItem={optionSet} setSelectedItem={setOptionSet} />
                ))}
              </div>
            </TabsContent>
            <TabsContent value="coupon">
              <Label className="text-muted-foreground my-4">複数選択できます。</Label>
              <div className="grid lg:grid-cols-3 gap-2">
                {shop && menus[shop]?.coupon.map((menuItem, index) => (
                  <MultiPanel key={index} menuItem={menuItem} selectedItem={couponSet} setSelectedItem={setCouponSet} />
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      <Card className="p-4 max-w-md mx-auto">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">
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
                const menuItem = menus[shop!].base.find(item => item.id === baseMenu)!;
                return (
                  <TableRow>
                    <TableCell className="text-start">{menuItem.name}</TableCell>
                    <TableCell className="text-end">{menuItem.price.toLocaleString()}円</TableCell>
                  </TableRow>
                );
              })()}
              {[...optionSet].map((optionId) => {
                const menuItem = menus[shop!].option.find(item => item.id === optionId)!;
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
                const menuItem = menus[shop!].coupon.find(item => item.id === couponId)!;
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
          <Label className="my-2 font-semibold text-lg">合計: {totalPrice.toLocaleString()}円</Label>
        </CardContent>
      </Card>
    </div>
  );
}
