'use client';

import { useEffect, useState } from 'react';

// import { useAIPriorityRecommendation } from '@/hooks/useAIPriorityRecommendation';
// import { AIPriorityRecommendation } from '@/components/AIPriorityRecommendation/AIPriorityRecommendation';
import Image from 'next/image';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type {
  Ticket,
  TicketFormData,
  TicketPriority,
  TicketStatus,
  // AIRecommendation,
} from '@/types/Ticket.interfaces';
import { INITIAL_FORM } from '@/constrains';

interface TicketFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: TicketFormData) => Promise<void>;
  initialData?: Ticket;
}

export function TicketFormDialog({
  open,
  onOpenChange,
  onSubmit,
  initialData,
}: TicketFormDialogProps) {
  const [form, setForm] = useState<TicketFormData>(INITIAL_FORM);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  // const { recommendation, loading: aiLoading } = useAIPriorityRecommendation(form.description);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (initialData) {
        setForm({
          title: initialData.title,
          description: initialData.description,
          status: initialData.status,
          priority: initialData.priority,
          assignedTo: initialData.assignedTo ?? '',
          image: initialData.image ?? '',
        });
      } else {
        setForm(INITIAL_FORM);
      }
    }, 0);

    return () => clearTimeout(timer);
  }, [initialData, open]);

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!form.title.trim()) {
      newErrors.title = 'Título obrigatório';
    }

    if (!form.description.trim()) {
      newErrors.description = 'Descrição obrigatória';
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    try {
      setLoading(true);

      await onSubmit(form);

      onOpenChange(false);
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = (file?: File) => {
    if (!file) {
      setForm(prev => ({
        ...prev,
        image: '',
      }));
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setForm(prev => ({
        ...prev,
        image: reader.result as string,
      }));
    };
    reader.readAsDataURL(file);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{initialData ? 'Editar ticket' : 'Novo ticket'}</DialogTitle>
          <DialogDescription>Dialog para criação ou edição de tickets.</DialogDescription>
        </DialogHeader>

        <div className="space-y-5">
          <div className="space-y-2">
            <Label>Título</Label>

            <Input
              value={form.title}
              onChange={e =>
                setForm({
                  ...form,
                  title: e.target.value,
                })
              }
            />

            {errors.title && <p className="text-sm text-red-500">{errors.title}</p>}
          </div>

          <div className="space-y-2">
            <Label>Responsável</Label>

            <Input
              placeholder="Nome do responsável (opcional)"
              value={form.assignedTo ?? ''}
              onChange={e =>
                setForm({
                  ...form,
                  assignedTo: e.target.value,
                })
              }
            />
          </div>

          <div className="space-y-2">
            <Label>Anexo de imagem</Label>

            <Input
              type="file"
              accept="image/*"
              onChange={e => handleImageUpload(e.target.files?.[0])}
            />

            {form.image ? (
              <div className="overflow-hidden rounded-xl border border-border bg-muted">
                <Image
                  src={form.image}
                  alt="Preview do anexo do ticket"
                  width={800}
                  height={450}
                  className="h-48 w-full object-cover"
                  unoptimized
                />
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                Adicione uma imagem para ilustrar o ticket.
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label>Descrição</Label>

            <Textarea
              rows={5}
              value={form.description}
              onChange={e =>
                setForm({
                  ...form,
                  description: e.target.value,
                })
              }
            />
            {errors.description && <p className="text-sm text-red-500">{errors.description}</p>}
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label>Status</Label>

              <Select
                value={form.status}
                onValueChange={(value: TicketStatus) =>
                  setForm({
                    ...form,
                    status: value,
                  })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>

                <SelectContent>
                  <SelectItem value="open">Aberto</SelectItem>

                  <SelectItem value="pending">Em andamento</SelectItem>

                  <SelectItem value="closed">Resolvido</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Prioridade</Label>

              <Select
                value={form.priority}
                onValueChange={(value: TicketPriority) =>
                  setForm({
                    ...form,
                    priority: value,
                  })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>

                <SelectContent>
                  <SelectItem value="low">Baixa</SelectItem>
                  <SelectItem value="medium">Média</SelectItem>
                  <SelectItem value="high">Alta</SelectItem>
                  <SelectItem value="critical">Crítica</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/*  NOT USED
          
          <AIPriorityRecommendation
            loading={aiLoading}
            recommendation={recommendation}
            onApply={priority => setForm({ ...form, priority })}
          /> } 
          
          */}

          <Button className="w-full" onClick={handleSubmit} disabled={loading}>
            {loading ? 'Salvando...' : 'Salvar ticket'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
