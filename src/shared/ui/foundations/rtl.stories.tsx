import type { Meta, StoryObj } from '@storybook/react';
import { useEffect, type ReactNode } from 'react';
import { Button } from '../button';
import { DataTableV2 } from '../data-table-v2';
import { Input } from '../input';
import { Checkbox } from '../primitives/checkbox';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuPortal,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger
} from '../primitives/dropdown-menu';
import { Label } from '../primitives/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectPortal,
  SelectTrigger,
  SelectValue,
  SelectViewport
} from '../primitives/select';
import { Switch, SwitchThumb } from '../primitives/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../primitives/tabs';
import { DirectionProvider } from '../primitives/utilities';
import styles from './rtl.stories.module.scss';

// ROADMAP D42: визуальная проверка Tier-1 в `dir="rtl"`. Список найденных проблем и остатка:
// docs/adoption/rtl-audit.md.

const meta = {
  title: 'Foundations/RTL',
  parameters: { layout: 'fullscreen' }
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

/** `dir` на <html> нужен порталам (меню, select): они рендерятся вне обёртки истории. */
const RtlRoot = ({ children }: { children: ReactNode }) => {
  useEffect(() => {
    const root = document.documentElement;
    const previousDir = root.getAttribute('dir');
    root.setAttribute('dir', 'rtl');
    return () => {
      if (previousDir === null) {
        root.removeAttribute('dir');
      } else {
        root.setAttribute('dir', previousDir);
      }
    };
  }, []);

  return (
    <DirectionProvider dir='rtl'>
      <div dir='rtl' lang='ar' className={styles.root}>
        {children}
      </div>
    </DirectionProvider>
  );
};

type Invoice = { id: string; customer: string; amount: string };

const invoices: Invoice[] = [
  { id: 'INV-1', customer: 'شركة النور', amount: '١٢٠٠' },
  { id: 'INV-2', customer: 'مؤسسة الأفق', amount: '٨٥٠' }
];

export const Tier1: Story = {
  render: () => (
    <RtlRoot>
      <section className={styles.section}>
        <h2 className={styles.title}>Кнопка, поле, переключатель, чекбокс</h2>
        <div className={styles.row}>
          <Button>حفظ</Button>
          <Button variant='secondary'>إلغاء</Button>
          <Input aria-label='الاسم' placeholder='الاسم الكامل' />
        </div>
        <div className={styles.row}>
          <Label htmlFor='rtl-switch'>الإشعارات</Label>
          <Switch id='rtl-switch' defaultChecked>
            <SwitchThumb />
          </Switch>
          <Checkbox id='rtl-check' defaultChecked aria-label='موافق' />
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.title}>Select, DropdownMenu с подменю (стрелка отражена)</h2>
        <div className={styles.row}>
          <Select defaultValue='riyadh' dir='rtl'>
            <SelectTrigger aria-label='المدينة'>
              <SelectValue />
            </SelectTrigger>
            <SelectPortal>
              <SelectContent>
                <SelectViewport>
                  <SelectItem value='riyadh'>الرياض</SelectItem>
                  <SelectItem value='cairo'>القاهرة</SelectItem>
                  <SelectItem value='amman'>عمّان</SelectItem>
                </SelectViewport>
              </SelectContent>
            </SelectPortal>
          </Select>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant='secondary'>القائمة</Button>
            </DropdownMenuTrigger>
            <DropdownMenuPortal>
              <DropdownMenuContent>
                <DropdownMenuItem>جديد</DropdownMenuItem>
                <DropdownMenuSub>
                  <DropdownMenuSubTrigger>المزيد</DropdownMenuSubTrigger>
                  <DropdownMenuPortal>
                    <DropdownMenuSubContent>
                      <DropdownMenuItem>تصدير</DropdownMenuItem>
                      <DropdownMenuItem>مشاركة</DropdownMenuItem>
                    </DropdownMenuSubContent>
                  </DropdownMenuPortal>
                </DropdownMenuSub>
              </DropdownMenuContent>
            </DropdownMenuPortal>
          </DropdownMenu>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.title}>Tabs (стрелки клавиатуры следуют направлению)</h2>
        <Tabs defaultValue='one' dir='rtl'>
          <TabsList aria-label='الأقسام'>
            <TabsTrigger value='one'>الأول</TabsTrigger>
            <TabsTrigger value='two'>الثاني</TabsTrigger>
            <TabsTrigger value='three'>الثالث</TabsTrigger>
          </TabsList>
          <TabsContent value='one'>محتوى القسم الأول</TabsContent>
          <TabsContent value='two'>محتوى القسم الثاني</TabsContent>
          <TabsContent value='three'>محتوى القسم الثالث</TabsContent>
        </Tabs>
      </section>

      <section className={styles.section}>
        <h2 className={styles.title}>DataTableV2: ручка изменения ширины у inline-end, ←/перетаскивание влево расширяет</h2>
        <DataTableV2
          data={invoices}
          rowKey='id'
          columns={[
            { id: 'id', header: 'الفاتورة', accessor: 'id', width: 140 },
            { id: 'customer', header: 'العميل', accessor: 'customer' },
            { id: 'amount', header: 'المبلغ', accessor: 'amount' }
          ]}
          enableColumnResize
          defaultColumnSizes={{ customer: 220 }}
        />
      </section>
    </RtlRoot>
  )
};
