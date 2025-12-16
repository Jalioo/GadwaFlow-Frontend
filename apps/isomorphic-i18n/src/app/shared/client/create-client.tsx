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
import {ClientSTATUSES, currencyOptions} from "@/types";
import {getStatusBadge} from "@/app/shared/invoice/invoice-list/columns";
import FormFooter from '@components/form-footer';
import { toast } from 'react-hot-toast';
import {
  CreateUserInput,
  createUserSchema,
} from '@/validators/create-user.schema';
import { clientsService, Client, CreateClientInput } from '@/services/clients.service';



const typesOptions = [
  { label: 'Company', value: 'company' },
  { label: 'Individual', value: 'individual' },
];

export default function CreateClient({
  id,
  record,
}: {
  id?: string;
  record?: CreateClientInput;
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

  const onSubmit: SubmitHandler<CreateClientInput> = async (data) => {

    setLoading(true);

    try {

      // Transform form data to API format
      const apiData: CreateClientInput = {
        name: data.name,
        email: data.email,
        phone: data.phone,
        tax_number: data.tax_number,
        currency: data.currency,
        type: data.type,
        status: data.status,
      };

      let response;
      if (id) {
        response = await clientsService.update(Number(id), apiData);
        
      } else {
        response = await clientsService.create(apiData);
      }
      router.push('/client');

      toast.success(
        <Text as="b">Client successfully {id ? 'updated' : 'added'}</Text>
      );

      // Navigate back to clients list

      // Reset form
      setReset({
        clientName: undefined,
        description: '',
        type: '',
        status: '',
        currency: 'EGP',
      });
    } catch (error: any) {
      toast.error(error?.message || `Failed to ${id ? 'update' : 'add'} client`);
    } finally {
      setLoading(false);
    }
  };


  return (
    <Form<CreateClientInput>
      validationSchema={createUserSchema}
      resetValues={reset}
      onSubmit={onSubmit}
      useFormProps={{
        defaultValues: {
          ...record,
          status: record?.status || 'active',
          type: record?.type || 'company',
          currency: record?.currency || 'EGP',
        },
      }}
      className="flex flex-grow flex-col @container [&_label]:font-medium"
    >
      {({ register, control, watch, formState: { errors } }) => {

        return (
        <>
          <div className="flex-grow pb-28">
            <div className="grid grid-cols-1 gap-8 divide-y divide-dashed divide-gray-200 @2xl:gap-10 @3xl:gap-12">

              <FormBlockWrapper
                title={'Info:'}
                description={'Client basic information'}
                className="pt-5"
              >
              <Input
                    label="Name"
                    placeholder="Enter client's name"
                    {...register('name')}
                    error={errors.name?.message}
                    className="col-span-full"
              />
              <Input
                label="Email"
                placeholder="Enter user's email address"
                {...register('email')}
                error={errors.email?.message}
              />
              <Input
                label="Phone"
                placeholder="Enter phone number"
                {...register('phone')}
                error={errors.phone?.message}
              />
              <Input
                label="Tax Number"
                placeholder="Enter tax number"
                {...register('tax_number')}
                error={errors.tax_number?.message}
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
              <Controller
                name="type"
                defaultValue="company"
                control={control}
                render={({ field: { name, onChange, value } }) => (
                  <Select
                    options={typesOptions}
                    value={value}
                    onChange={onChange}
                    name={name}
                    label="Type"
                    error={errors?.type?.message}
                    getOptionValue={(option) => option.value}
                    displayValue={(selected: string) =>
                      typesOptions.find((option) => option.value === selected)
                        ?.label ?? ''
                    }
                    dropdownClassName="!z-[1] h-auto"
                    inPortal={false}
                  />
                )}
              />
  
              <Controller
                name="status"
                defaultValue="active"
                control={control}
                render={({ field: { name, onChange, value } }) => (
                  <Select
                    options={ClientSTATUSES}
                    value={value}
                    onChange={onChange}
                    name={name}
                    label="Status"
                    error={errors?.status?.message}
                    getOptionValue={(option) => option.value}
                    displayValue={(selected: string) =>
                      ClientSTATUSES.find((option) => option.value === selected)
                        ?.label ?? ''
                    }
                    dropdownClassName="!z-[1] h-auto"
                    inPortal={false}
                  />
                  )}
                />
              </FormBlockWrapper>

              
            </div>
          </div>

          <FormFooter
            isLoading={isLoading}
            submitBtnText={id ? 'Update Client' : 'Add Client'}
          />
        </>
        );
      }}
    </Form>
  );
}
