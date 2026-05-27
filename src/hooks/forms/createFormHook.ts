import { useForm, UseFormReturn, DefaultValues, FieldValues } from 'react-hook-form';
import { useState, useCallback } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

interface MutationResult {
  isLoading: boolean;
  error?: unknown;
}

interface MutationTrigger<TRequest, TResponse> {
  (data: TRequest): { unwrap: () => Promise<TResponse> };
}

export interface FormHookResult<TFormData extends FieldValues, TResponse = unknown>
  extends UseFormReturn<TFormData> {
  form: UseFormReturn<TFormData>;
  onSubmit: (e?: React.BaseSyntheticEvent) => Promise<void>;
  onCancel: () => void;
  isLoading: boolean;
  error: unknown;
  isSuccess: boolean;
  data: TResponse | null;
}

export function createFormHook<TFormData extends FieldValues, TRequest, TResponse>(
  schema: z.ZodType<TFormData>,
  useMutation: () => readonly [MutationTrigger<TRequest, TResponse>, MutationResult],
  defaultValues: DefaultValues<TFormData>,
  options?: {
    transform?: (data: TFormData) => TRequest;
    onSuccess?: (result: TResponse) => void;
    onCancel?: () => void;
    mode?: 'onSubmit' | 'onBlur' | 'onChange' | 'onTouched' | 'all';
  }
) {
  return function useFormHook(): FormHookResult<TFormData, TResponse> {
    const [mutation, { isLoading, error }] = useMutation();
    const [isSuccess, setIsSuccess] = useState(false);
    const [data, setData] = useState<TResponse | null>(null);

    const form = useForm<TFormData>({
      resolver: zodResolver(schema),
      defaultValues,
      mode: options?.mode,
    });

    const onSubmit = useCallback(async (formData: TFormData) => {
      try {
        const requestData = options?.transform
          ? options.transform(formData)
          : (formData as unknown as TRequest);
        const result = await mutation(requestData).unwrap();
        setIsSuccess(true);
        setData(result);
        options?.onSuccess?.(result);
      } catch {
        // Error is captured by RTK Query's mutation `error` state — no re-throw needed
      }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [mutation]);

    const onCancel = useCallback(() => {
      form.reset(form.formState.defaultValues as DefaultValues<TFormData>);
      options?.onCancel?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [form]);

    return {
      ...form,
      form,
      onSubmit: form.handleSubmit(onSubmit),
      onCancel,
      isLoading,
      error,
      isSuccess,
      data,
    };
  };
}
