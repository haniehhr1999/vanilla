import Link from "next/link";
import {
  addCategoryAction,
  deleteCategoryAction,
  deleteProductAction,
  saveProductAction,
  updateCategoryAction,
} from "@/app/admin/actions";
import { Button } from "@/components/ui/button";
import type { CatalogCategory, Product } from "@/types/product";
import { formatPrice } from "@/lib/utils";

type CatalogManagerProps = {
  categories: CatalogCategory[];
  products: Product[];
  editProduct?: Product | null;
};

export function CatalogManager({
  categories,
  products,
  editProduct,
}: CatalogManagerProps) {
  return (
    <div className="space-y-10">
      <section className="space-y-5">
        <div>
          <h2 className="text-xl font-medium text-chocolate">دسته‌بندی‌ها</h2>
          <p className="mt-1 text-sm text-chocolate/60">
            مثلاً کیک، حلوا، کوکی — اضافه، ویرایش یا حذف کنید.
          </p>
        </div>

        <form
          action={addCategoryAction}
          className="grid gap-3 rounded-[1.5rem] border border-chocolate/10 bg-white/70 p-5 sm:grid-cols-[1fr_1fr_auto]"
        >
          <input
            name="label"
            required
            placeholder="نام دسته (مثلاً حلوا)"
            className="h-11 rounded-2xl border border-chocolate/15 bg-vanilla/70 px-4 outline-none ring-caramel focus:ring-2"
          />
          <input
            name="emoji"
            placeholder="ایموجی"
            defaultValue="🧁"
            className="h-11 rounded-2xl border border-chocolate/15 bg-vanilla/70 px-4 outline-none ring-caramel focus:ring-2"
          />
          <Button type="submit">افزودن دسته</Button>
        </form>

        <ul className="space-y-3">
          {categories.map((category) => (
            <li
              key={category.id}
              className="rounded-[1.5rem] border border-chocolate/10 bg-white/70 p-4"
            >
              <form
                action={updateCategoryAction}
                className="grid gap-3 sm:grid-cols-[auto_1fr_auto_auto] sm:items-center"
              >
                <input type="hidden" name="id" value={category.id} />
                <span className="text-xl" aria-hidden>
                  {category.emoji}
                </span>
                <input
                  name="label"
                  defaultValue={category.label}
                  required
                  className="h-11 rounded-2xl border border-chocolate/15 bg-vanilla/70 px-4 outline-none ring-caramel focus:ring-2"
                />
                <input
                  name="emoji"
                  defaultValue={category.emoji}
                  className="h-11 w-24 rounded-2xl border border-chocolate/15 bg-vanilla/70 px-4 outline-none ring-caramel focus:ring-2"
                />
                <Button type="submit" size="sm" variant="outline">
                  ذخیره
                </Button>
              </form>
              <form action={deleteCategoryAction} className="mt-3">
                <input type="hidden" name="id" value={category.id} />
                <Button type="submit" size="sm" variant="ghost">
                  حذف دسته و محصولاتش
                </Button>
              </form>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-5">
        <div>
          <h2 className="text-xl font-medium text-chocolate">
            {editProduct ? "ویرایش محصول" : "افزودن محصول"}
          </h2>
          <p className="mt-1 text-sm text-chocolate/60">
            برای هر دسته می‌توانید محصول اضافه، ویرایش یا حذف کنید.
          </p>
        </div>

        <ProductForm categories={categories} product={editProduct} />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-medium text-chocolate">لیست محصولات</h2>
        {products.length === 0 ? (
          <p className="rounded-[1.5rem] bg-blush/40 px-6 py-8 text-chocolate/70">
            محصولی ثبت نشده است.
          </p>
        ) : (
          <ul className="space-y-3">
            {products.map((product) => {
              const categoryLabel =
                categories.find((item) => item.id === product.category)
                  ?.label ?? product.category;
              return (
                <li
                  key={product.slug}
                  className="flex flex-col gap-3 rounded-[1.5rem] border border-chocolate/10 bg-white/70 p-5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="font-medium text-chocolate">{product.name}</p>
                    <p className="mt-1 text-sm text-chocolate/55">
                      {categoryLabel} · {formatPrice(product.price)}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button asChild size="sm" variant="outline">
                      <Link href={`/admin/catalog?edit=${product.slug}`}>
                        ویرایش
                      </Link>
                    </Button>
                    <form action={deleteProductAction}>
                      <input type="hidden" name="slug" value={product.slug} />
                      <Button type="submit" size="sm" variant="ghost">
                        حذف
                      </Button>
                    </form>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}

function ProductForm({
  categories,
  product,
}: {
  categories: CatalogCategory[];
  product?: Product | null;
}) {
  return (
    <form
      action={saveProductAction}
      className="space-y-4 rounded-[1.75rem] border border-chocolate/10 bg-white/70 p-5 sm:p-8"
    >
      {product ? (
        <input type="hidden" name="previousSlug" value={product.slug} />
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="نام محصول" name="name" defaultValue={product?.name} required />
        <Field
          label="اسلاگ"
          name="slug"
          defaultValue={product?.slug}
          placeholder="vanilla-dream-birthday"
        />
      </div>

      <label className="block space-y-2">
        <span className="text-sm text-chocolate/70">دسته</span>
        <select
          name="category"
          required
          defaultValue={product?.category ?? categories[0]?.id}
          className="h-11 w-full rounded-2xl border border-chocolate/15 bg-vanilla/70 px-4 outline-none ring-caramel focus:ring-2"
        >
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.emoji} {category.label}
            </option>
          ))}
        </select>
      </label>

      <Field
        label="توضیح کوتاه"
        name="shortDescription"
        defaultValue={product?.shortDescription}
        required
      />

      <label className="block space-y-2">
        <span className="text-sm text-chocolate/70">توضیح کامل</span>
        <textarea
          name="description"
          required
          rows={5}
          defaultValue={product?.description}
          className="w-full rounded-2xl border border-chocolate/15 bg-vanilla/70 px-4 py-3 outline-none ring-caramel focus:ring-2"
        />
      </label>

      <div className="grid gap-4 sm:grid-cols-3">
        <Field
          label="قیمت (تومان)"
          name="price"
          type="number"
          defaultValue={product ? String(product.price) : ""}
          required
        />
        <Field label="وزن / تعداد" name="weight" defaultValue={product?.weight} />
        <label className="flex items-end gap-2 pb-2 text-sm text-chocolate/80">
          <input
            type="checkbox"
            name="popular"
            defaultChecked={product?.popular}
            className="size-4 rounded border-chocolate/30"
          />
          محصول محبوب
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="آدرس تصویر"
          name="image"
          defaultValue={product?.image}
          placeholder="/images/products/..."
        />
        <Field
          label="متن جایگزین تصویر"
          name="imageAlt"
          defaultValue={product?.imageAlt}
        />
      </div>

      <Field
        label="مواد اولیه (با ویرگول)"
        name="ingredients"
        defaultValue={product?.ingredients?.join("، ")}
        placeholder="آرد، تخم‌مرغ، شکر"
      />

      <div className="flex flex-wrap gap-3">
        <Button type="submit" size="lg">
          {product ? "ذخیره محصول" : "افزودن محصول"}
        </Button>
        {product ? (
          <Button asChild variant="outline">
            <Link href="/admin/catalog">انصراف از ویرایش</Link>
          </Button>
        ) : null}
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  defaultValue,
  required,
  type = "text",
  placeholder,
}: {
  label: string;
  name: string;
  defaultValue?: string;
  required?: boolean;
  type?: string;
  placeholder?: string;
}) {
  return (
    <label className="block space-y-2">
      <span className="text-sm text-chocolate/70">{label}</span>
      <input
        type={type}
        name={name}
        defaultValue={defaultValue}
        required={required}
        placeholder={placeholder}
        className="h-11 w-full rounded-2xl border border-chocolate/15 bg-vanilla/70 px-4 outline-none ring-caramel focus:ring-2"
      />
    </label>
  );
}
