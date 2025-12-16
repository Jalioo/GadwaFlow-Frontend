'use client';

import { Text, Button, Input, Textarea, ActionIcon, Select } from 'rizzui';
import { useFieldArray, Controller } from 'react-hook-form';
import { useEffect, useState } from 'react';
import { calculateTotalPrice } from '@utils/calculate-total-price';
import { PiMinusBold, PiPlusBold, PiTrashBold } from 'react-icons/pi';
import { FormBlockWrapper } from '@/app/shared/invoice/form-utils';
import { currencyOptions } from '@/types';

// quantity component for invoice
function QuantityInput({
  name,
  error,
  onChange,
  defaultValue,
}: {
  name?: string;
  error?: string;
  onChange?: (value: number) => void;
  defaultValue?: number;
}) {
  const [value, setValue] = useState(defaultValue ?? 1);

  function handleIncrement() {
    let newValue = value + 1;
    setValue(newValue);
    onChange && onChange(newValue);
  }

  function handleDecrement() {
    let newValue = value > 1 ? value - 1 : 1;
    setValue(newValue);
    onChange && onChange(newValue);
  }

  function handleOnChange(inputValue: number) {
    setValue(Number(inputValue));
    onChange && onChange(inputValue);
  }

  useEffect(() => {
    setValue(defaultValue ?? 1);
    onChange && onChange(defaultValue ?? 1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Input
      label="Quantity"
      type="number"
      min={1}
      name={name}
      value={value}
      placeholder="1"
      onChange={(e) => handleOnChange(Number(e.target.value))}
      suffix={
        <>
          <ActionIcon
            title="Decrement"
            size="sm"
            variant="outline"
            className="scale-90 shadow-sm"
            onClick={() => handleDecrement()}
          >
            <PiMinusBold className="h-3.5 w-3.5" strokeWidth={2} />
          </ActionIcon>
          <ActionIcon
            title="Increment"
            size="sm"
            variant="outline"
            className="scale-90 shadow-sm"
            onClick={() => handleIncrement()}
          >
            <PiPlusBold className="h-3.5 w-3.5" strokeWidth={2} />
          </ActionIcon>
        </>
      }
      suffixClassName="flex gap-1 items-center -me-2"
      error={error}
    />
  );
}

// multiple invoice items generate component
export function AddInvoiceItems({ watch, register, control, errors }: any) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'items',
  });
  const discount = watch('discount') as number;
  const discountType = watch('discount_type') as string || 'fixed';
  const taxes = watch('taxes') as number;
  const currency = watch('currency') as string;

  function calculateSubTotal(): number {
    let subTotal = 0;
    fields.forEach((_, index) => {
      const itemPrice = watch(`items.${index}.price` ?? 0) as number;
      const itemQuantity = watch(`items.${index}.quantity` ?? 1) as number;
      subTotal += itemPrice * itemQuantity;
    });
    return subTotal as number;
  }

  return (
    <FormBlockWrapper
      title={'Item Details:'}
      description={'Add one or multiple item'}
      className="pt-7 @2xl:pt-9 @3xl:pt-11"
    >
      <div className="col-span-2 @container">
        {fields.map((field: any, index) => {
          const priceValue = watch(
            `items.${index}.price`,
            field.price ?? 0
          ) as number;

          const quantityValue = watch(
            `items.${index}.quantity`,
            field.quantity ?? 1
          ) as number;

          return (
            <div
              key={field.id}
              className="mb-8 grid grid-cols-1 items-start rounded-lg border border-muted p-4 shadow @md:p-5 @xl:p-6"
            >
              <div className="grid w-full items-start gap-3 @md:grid-cols-2 @lg:gap-4 @xl:grid-cols-3 @2xl:gap-5 @4xl:grid-cols-4">
                <Input
                  label="Item"
                  placeholder="Enter item name"
                  {...register(`items.${index}.item`)}
                  defaultValue={field.item}
                  error={errors?.items?.[index]?.item?.message}
                  className="@md:col-span-2 @xl:col-span-3 @2xl:col-span-1 @4xl:col-span-2"
                />
                <Controller
                  name={`items.${index}.quantity`}
                  control={control}
                  render={({ field: { name, onChange, value } }) => (
                    <QuantityInput
                      name={name}
                      onChange={(value) => onChange(value)}
                      defaultValue={field.quantity ?? value}
                      error={errors?.items?.[index]?.quantity?.message}
                    />
                  )}
                />
                <div className="flex items-start @xl:col-span-2 @2xl:col-span-1">
                  <Input
                    label="Price"
                    type="number"
                    prefix={`${currency}` || '$'}
                    placeholder="100"
                    {...register(`items.${index}.price`)}
                    defaultValue={field.price}
                    error={errors?.items?.[index]?.price?.message}
                    className="w-full"
                  />

                  <div className="ms-3 mt-9 flex items-start text-sm">
                    <Text className="me-1 text-gray-500">Total:</Text>
                    <Text as="b" className="font-medium">
                      ${priceValue * quantityValue}
                    </Text>
                  </div>
                </div>
                <Textarea
                  label="Description"
                  placeholder="Enter item description"
                  {...register(`items.${index}.description`)}
                  defaultValue={field.description}
                  error={errors?.items?.[index]?.description?.message}
                  className="row-start-2 @md:col-span-2 @xl:col-span-3 @xl:row-start-2 @4xl:col-span-4"
                  textareaClassName="h-20"
                />
              </div>
              <Button
                variant="text"
                color="danger"
                onClick={() => remove(index)}
                className="-mx-2 -mb-1 ms-auto mt-5 h-auto px-2 py-1 font-semibold"
              >
                <PiTrashBold className="me-1 h-[18px] w-[18px]" /> Remove
              </Button>
            </div>
          );
        })}

        <div className="flex w-full flex-col items-start justify-between ">
          <Button
            onClick={() =>
              append({ item: '', description: '', quantity: 1, price: '' })
            }
            variant="flat"
            className="-mt-2 mb-7 w-full "
          >
            <PiPlusBold className="me-1.5 h-4 w-4" /> Add Item
          </Button>

          <div className="grid w-full gap-2 @4xl:w-auto">
            <div className="grid grid-cols-3 gap-3 @lg:gap-4">
              <div className="flex gap-2">
                <Input
                  type="number"
                  label="Discount"
                  placeholder="50"
                  {...register('discount')}
                  error={errors.discount?.message}
                  className="flex-1"
                />
                <Controller
                  name="discount_type"
                  control={control}
                  defaultValue="fixed"
                  render={({ field: { onChange, value } }) => (
                    <Select
                      label="Type"
                      options={[
                        { label: 'Fixed', value: 'fixed' },
                        { label: '%', value: 'percentage' },
                      ]}
                      value={value}
                      onChange={(selected: any) => onChange(selected?.value || selected)}
                      displayValue={(selected: string) =>
                        selected === 'fixed' ? 'Fixed' : '%'
                      }
                      className="flex-1"
                      error={errors.discount_type?.message}
                    />
                  )}
                />
              </div>
              <Input
                type="number"
                label="Taxes"
                suffix={'%'}
                placeholder="14"
                {...register('taxes')}
                error={errors.taxes?.message}
              />
              <Controller
                name="currency"
                control={control}
                defaultValue="EGP"
                render={({ field: { onChange, value } }) => (
                  <Select
                    label="Currency"
                    placeholder="Select currency"
                    searchable
                    options={currencyOptions}
                    value={value}
                    displayValue={(selected: string) =>
                      currencyOptions?.find((c) => c.value === selected)?.label ||
                      ''
                    }
                    onChange={(selected: any) => onChange(selected?.value || selected)}
                    error={errors.currency?.message}
                  />
                )}
              />
            </div>

            <div className="ms-auto mt-6 grid w-full gap-3.5 text-sm text-gray-600 @xl:max-w-xs">
              <Text className="flex items-center justify-between">
                Subtotal:{' '}
                <Text as="span" className="font-medium text-gray-700">
                  {calculateSubTotal()}{` ${currency}` || ' $'}
                </Text>
              </Text>
              <Text className="flex items-center justify-between">
                Discount:{' '}
                <Text as="span" className="font-medium text-gray-700">
                  {discount ? `${discount}${discountType === 'percentage' ? '%' : (currency || '$')}` : '--'}
                </Text>
              </Text>
              <Text className="flex items-center justify-between">
                Taxes:{' '}
                <Text as="span" className="font-medium text-red">
                  {taxes ? `${taxes}%` : '--'}
                </Text>
              </Text>
              <Text className="flex items-center justify-between text-base font-semibold text-gray-900">
                Total:{' '}
                <Text as="span">
                  {calculateTotalPrice(
                    calculateSubTotal(),
                    0,
                    discount,
                    taxes, 
                    discountType as 'fixed' | 'percentage'
                  ) ?? '--'}
                  {` ${currency}` || ' $'}
                </Text>
              </Text>
            </div>
          </div>
        </div>
      </div>
    </FormBlockWrapper>
  );
}
