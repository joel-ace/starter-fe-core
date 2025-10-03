import { useForm, UseFormReturn, DefaultValues, FieldValues } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

interface MutationResult {
  isLoading: boolean;
  error?: unknown;
}

interface MutationTrigger<TRequest, TResponse> {
  (data: TRequest): { unwrap: () => Promise<TResponse> };
}

export interface FormHookResult<TFormData extends FieldValues> extends UseFormReturn<TFormData> {
  onSubmit: (e?: React.BaseSyntheticEvent) => Promise<void>;
  isLoading: boolean;
  error: unknown;
}

export function createFormHook<TFormData extends FieldValues, TRequest, TResponse>(
  schema: z.ZodType<TFormData>,
  useMutation: () => readonly [MutationTrigger<TRequest, TResponse>, MutationResult],
  defaultValues: DefaultValues<TFormData>,
  options?: {
    transform?: (data: TFormData) => TRequest;
    onSuccess?: (result: TResponse) => void;
  }
) {
  return function useFormHook(): FormHookResult<TFormData> {
    const [mutation, { isLoading, error }] = useMutation();
    const form = useForm<TFormData>({
      resolver: zodResolver(schema),
      defaultValues,
    });

    const onSubmit = async (data: TFormData) => {
      try {
        const requestData = options?.transform ? options.transform(data) : (data as unknown as TRequest);
        const result = await mutation(requestData).unwrap();
        options?.onSuccess?.(result);
      } catch (err) {
        console.error('Form submission failed:', err);
        throw err;
      }
    };

    return {
      ...form,
      onSubmit: form.handleSubmit(onSubmit),
      isLoading,
      error,
    };
  };
}
