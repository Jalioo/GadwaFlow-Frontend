'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { SubmitHandler, Controller } from 'react-hook-form';
import { Form } from '@ui/form';
import { Text, Input, Select, Textarea } from 'rizzui';
import { DatePicker } from '@ui/datepicker';
import {
  FormBlockWrapper,
} from '@/app/shared/contract/form-utils';
import {ContractSTATUSES, currencyOptions} from "@/types";
import {getStatusBadge} from "@/app/shared/invoice/invoice-list/columns";
import FormFooter from '@components/form-footer';
import { toast } from 'react-hot-toast';
import {
  ContractFormInput,
  contractFormSchema,
} from '@/validators/create-contract.schema';
import { clientsService, Client } from '@/services/clients.service';
import { contractsService, CreateContractInput } from '@/services/contracts.service';

const contractItems = [
  { item: '', description: '', quantity: 1, price: undefined },
];

export default function CreateContract({
  id,
  record,
}: {
  id?: string;
  record?: ContractFormInput;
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

  const onSubmit: SubmitHandler<ContractFormInput> = async (data) => {

    setLoading(true);

    try {

      // Transform form data to API format
      const apiData: CreateContractInput = {
        client_id: data.clientName,
        subject: data.subject,
        description: data.description,
        type: data.type,
        start_date: data.startDate.toISOString().split('T')[0],
        end_date: data.endDate.toISOString().split('T')[0],
        total_amount: data.totalAmount,
        currency: data.currency,
        notes: data.notes,
        status: data.status,
      };

      let response;
      if (id) {
        response = await contractsService.update(Number(id), apiData);
        
      } else {
        response = await contractsService.create(apiData);
      }
      router.push('/contract');

      toast.success(
        <Text as="b">Contract successfully {id ? 'updated' : 'created'}</Text>
      );

      // Navigate back to contracts list

      // Reset form
      setReset({
        clientName: undefined,
        subject: '',
        description: '',
        type: '',
        autoRenew: false,
        totalAmount: 0,
        notes: '',
        startDate: new Date(),
        endDate: new Date(),
        status: 'draft',
        currency: 'EGP',
      });
    } catch (error: any) {
      toast.error(error?.message || `Failed to ${id ? 'update' : 'create'} contract`);
    } finally {
      setLoading(false);
    }
  };


  return (
    <Form<ContractFormInput>
      validationSchema={contractFormSchema}
      resetValues={reset}
      onSubmit={onSubmit}
      useFormProps={{
        defaultValues: {
          ...record,
          startDate: new Date(),
          status: 'draft',
        },
      }}
      className="flex flex-grow flex-col @container [&_label]:font-medium"
    >
      {({ register, control, watch, formState: { errors } }) => {
        const currency = watch('currency') || 'EGP';
        const totalAmount = watch('totalAmount') || 0;
        
        return (
        <>
          <div className="flex-grow pb-10">
            <div className="grid grid-cols-1 gap-8 divide-y divide-dashed divide-gray-200 @2xl:gap-10 @3xl:gap-12">

              <FormBlockWrapper
                title={'To:'}
                description={'To he who will receive this contract'}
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
                  name="subject"
                  control={control}
                  render={({ field: { value, onChange } }) => (
                    <Input
                      label="Subject"
                      {...register('subject')}
                      onChange={onChange}
                    />
                  )}
                />
                <Textarea
                  label="Description"
                  placeholder="Enter description"
                  {...register('description')}
                  error={errors.description?.message}
                  textareaClassName="h-20"
                  className="col-span-2"
                />
              </FormBlockWrapper>

              <FormBlockWrapper
                title={'Schedule:'}
                description={'To he who will receive this contract'}
                className="pt-7 @2xl:pt-9 @3xl:pt-11"
              >
                <div className="col-span-2 grid grid-cols-1 items-baseline gap-5 @lg:grid-cols-2 @5xl:grid-cols-4">
                  <div className="[&>.react-datepicker-wrapper]:w-full">
                    <Controller
                      name="startDate"
                      control={control}
                      render={({ field: { value, onChange } }) => (
                        <DatePicker
                          inputProps={{ label: 'Start Date' }}
                          placeholderText="Select Date"
                          selected={value}
                          onChange={onChange}
                        />
                      )}
                    />
                  </div>
                  <div className="[&>.react-datepicker-wrapper]:w-full">
                    <Controller
                      name="endDate"
                      control={control}
                      render={({ field: { value, onChange } }) => (
                        <DatePicker
                          inputProps={{
                            label: 'End Date',
                            error: errors?.endDate?.message,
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
                        options={ContractSTATUSES}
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
                  <Input
                    label="Type"
                    placeholder="Enter type"
                    {...register('type')}
                    error={errors.type?.message}
                  />
                </div>
              </FormBlockWrapper>

              <FormBlockWrapper
                title={'Schedule:'}
                description={'To he who will receive this contract'}
                className="pt-7 @2xl:pt-9 @3xl:pt-11"
              >
                <Input
                  label="Total Amount"
                  type="number"
                  prefix={`${currency}` || '$'}
                  placeholder="100"
                  {...register('totalAmount')}
                  defaultValue={totalAmount}
                  error={errors?.totalAmount?.message}
                  className="w-full"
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
                <Input
                    label="Notes"
                    placeholder="Enter notes"
                    {...register('notes')}
                    error={errors.notes?.message}
                  />
              </FormBlockWrapper>

            </div>
          </div>

          <FormFooter
            isLoading={isLoading}
            submitBtnText={id ? 'Update Contract' : 'Create Contract'}
          />
        </>
        );
      }}
    </Form>
  );
}
