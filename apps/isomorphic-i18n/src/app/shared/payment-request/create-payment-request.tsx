'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { SubmitHandler, Controller } from 'react-hook-form';
import { Form } from '@ui/form';
import { Text, Input, Select, Textarea } from 'rizzui';
import { DatePicker } from '@ui/datepicker';
import {
  FormBlockWrapper,
} from '@/app/shared/payment-request/form-utils';
import {PaymentRequestSTATUSES, paymentRequestOptions} from "@/types";
import {getStatusBadge} from "@/app/shared/invoice/invoice-list/columns";
import { AddPaymentRequestItems } from '@/app/shared/payment-request/add-payment-request-items';
import FormFooter from '@components/form-footer';
import { toast } from 'react-hot-toast';
import {
  PaymentRequestFormInput,
  paymentRequestFormSchema,
} from '@/validators/create-payment-request-schema';
import { clientsService, Client } from '@/services/clients.service';
import { paymentRequestsService, CreatePaymentRequestInput } from '@/services/payment-requests.service';

const paymentRequestItems = [
  { item: '', description: '', quantity: 1, price: undefined },
];

export default function CreatePaymentRequest({
  id,
  record,
}: {
  id?: string;
  record?: PaymentRequestFormInput;
}) {
  const [reset, setReset] = useState({});
  const [isLoading, setLoading] = useState(false);
  const [clients, setClients] = useState<Client[]>([]);
  const [loadingClients, setLoadingClients] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchClients = async () => {
      try {
        const response = await clientsService.getAll();
        setClients(response.data.data);
      } catch (error) {
        toast.error('Failed to load clients');
      } finally {
        setLoadingClients(false);
      }
    };

    fetchClients();
  }, []);

  const clientOptions = clients.map((client) => ({
    label: client.name,
    value: client.id,
  }));

  const onSubmit: SubmitHandler<PaymentRequestFormInput> = async (data) => {

    setLoading(true);

    try {
      // Calculate totals
      const itemsTotal = data.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      const taxAmount = data.tax || 0;
      const discountAmount = data.discountAmount || 0;
      const totalAmount = itemsTotal + taxAmount - discountAmount;

      // Transform form data to API format
      const apiData: CreatePaymentRequestInput = {
        client_id: data.clientName,
        date: data.date.toISOString().split('T')[0],
        due_date: data.dueDate.toISOString().split('T')[0],
        payment_type: data.paymentType || '',
        project_name: data.projectName || '',
        subtotal: itemsTotal,
        total_amount: totalAmount,
        items: data.items.map(item => ({
          subject: item.item,
          description: item.description,
          qty: item.quantity,
          amount: item.price,
          tax: 0,
          subtotal: item.price * item.quantity,
        })),
        tax: taxAmount,
        discount_amount: discountAmount,
        discount_type: data.discountType || 'fixed',
        currency: data.currency,
        notes: data.notes,
        status: data.status,
      };

      let response;
      if (id) {
        response = await paymentRequestsService.update(Number(id), apiData);

      } else {
        response = await paymentRequestsService.create(apiData);
      }
      router.push(`/payment-request/${response.id}`);

      toast.success(
        <Text as="b">Payment Request successfully {id ? 'updated' : 'created'}</Text>
      );


      // setReset({
      //   clientName: undefined,
      //   clientAddress: '',
      //   paymentMethod: '',
      //   notes: '',
      //   discount: 0,
      //   taxes: 0,
      //   createDate: new Date(),
      //   status: 'draft',
      //   items: paymentRequestItems,
      //   currency: 'EGP',
      //   discount_type: 'fixed',
      // });
    } catch (error: any) {
      toast.error(error?.message || `Failed to ${id ? 'update' : 'create'} payment request`);
    } finally {
      setLoading(false);
    }
  };

  const newItems = record?.items
    ? record.items.map((item) => ({
        ...item,
      }))
    : paymentRequestItems;

  return (
    <Form<PaymentRequestFormInput>
      validationSchema={paymentRequestFormSchema}
      resetValues={reset}
      onSubmit={onSubmit}
      useFormProps={{
        defaultValues: {
          ...record,
          date: new Date(),
          status: 'draft',
          items: newItems,
        },
      }}
      className="flex flex-grow flex-col @container [&_label]:font-medium"
    >
      {({ register, control, watch, formState: { errors } }) => {
        
        return (
        <>
          <div className="flex-grow pb-10">
            <div className="grid grid-cols-1 gap-8 divide-y divide-dashed divide-gray-200 @2xl:gap-10 @3xl:gap-12">

              <FormBlockWrapper
                title={'To:'}
                description={'To he who will receive this payment request'}
                className="pt-7 @2xl:pt-9 @3xl:pt-11"
              >
                <Controller
                  name="clientName"
                  control={control}
                  render={({ field: { onChange, value } }) => (
                    <Select
                      label="Client"
                      placeholder="Select client"
                      searchable
                      options={clientOptions}
                      value={value}
                      onChange={(selected: any) => onChange(selected?.value || selected)}
                      error={errors.clientName?.message}
                      disabled={loadingClients}
                      displayValue={(selected: number) => 
                        clientOptions?.find((c) => c.value === selected)?.label || ''
                      }
                    />
                  )}
                />
                <Controller
                  name="projectName"
                  control={control}
                  render={({ field: { value, onChange } }) => (
                    <Input
                      label="Project Name"
                      {...register('projectName')}
                      onChange={onChange}
                    />
                  )}
                /> 
                <Textarea
                  label="Description"
                  placeholder="Enter Project Description"
                  {...register('description')}
                  error={errors.description?.message}
                  textareaClassName="h-20"
                  className="col-span-2"
                />
              </FormBlockWrapper>

              <FormBlockWrapper
                title={'Schedule:'}
                description={'To he who will receive this payment request'}
                className="pt-7 @2xl:pt-9 @3xl:pt-11"
              >
                <div className="col-span-2 grid grid-cols-1 items-baseline gap-5 @lg:grid-cols-2 @5xl:grid-cols-4">
                  <div className="[&>.react-datepicker-wrapper]:w-full">
                    <Controller
                      name="date"
                      control={control}
                      render={({ field: { value, onChange } }) => (
                        <DatePicker
                          inputProps={{ label: 'Date Create' }}
                          placeholderText="Select Date"
                          selected={value}
                          onChange={onChange}
                        />
                      )}
                    />
                  </div>
                  <div className="[&>.react-datepicker-wrapper]:w-full">
                    <Controller
                      name="dueDate"
                      control={control}
                      render={({ field: { value, onChange } }) => (
                        <DatePicker
                          inputProps={{
                            label: 'Due Date',
                            error: errors?.dueDate?.message,
                          }}
                          placeholderText="Select Date"
                          selected={value}
                          onChange={onChange}
                        />
                      )}
                    />
                  </div>
                  <Controller
                    name="status"
                    control={control}
                    render={({ field: { name, onChange, value } }) => (
                      <Select
                        dropdownClassName="!z-10 h-auto"
                        inPortal={false}
                        options={PaymentRequestSTATUSES}
                        value={value}
                        onChange={onChange}
                        name={name}
                        label="Status"
                        error={errors?.status?.message}
                        getOptionValue={(option) => option.value}
                        getOptionDisplayValue={(option) =>
                          getStatusBadge(option.label as string)
                        }
                        displayValue={(selected: string) =>
                          getStatusBadge(selected[0].toUpperCase() + selected.slice(1))
                        }
                      />
                    )}
                  />
                  <Controller
                    name="paymentType"
                    control={control}
                    render={({ field: { name, onChange, value } }) => (
                      <Select
                        dropdownClassName="!z-10 h-auto"
                        inPortal={false}
                        options={paymentRequestOptions}
                        value={value}
                        onChange={onChange}
                        name={name}
                        label="Payment Type"
                        error={errors?.paymentType?.message}
                        getOptionValue={(option) => option.value}
                        // getOptionDisplayValue={(option) =>
                        //   option.label as string
                        // }
                        displayValue={(selected: string) =>
                          selected[0].toUpperCase() + selected.slice(1)
                        }
                      />
                    )}
                  />

                </div>
              </FormBlockWrapper>

              <FormBlockWrapper
                title={'Addition:'}
                description={'Addtional information about the payment request'}
                className="pt-7 @2xl:pt-9 @3xl:pt-11"
              >
                  <Textarea
                    label="Notes"
                    placeholder="Enter notes"
                    {...register('notes')}
                    error={errors.notes?.message}
                    textareaClassName="h-20"
                    className="col-span-2"
                  />
              </FormBlockWrapper>

              <AddPaymentRequestItems
                watch={watch}
                control={control}
                register={register}
                errors={errors}
              />
            </div>
          </div>


          <FormFooter
            isLoading={isLoading}
            submitBtnText={id ? 'Update Payment Request' : 'Create Payment Request'}
          />
        </>
        );
      }}
    </Form>
  );
}
