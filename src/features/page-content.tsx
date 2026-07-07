import { CardAlert, CardChart, CardMetric, CardPremium } from "@/components/ui/card";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/ui/section";
import { Status } from "@/components/ui/status";

export type FeaturePage = {
  title: string;
  description: string;
};

export function FeaturePageTemplate({ title, description }: FeaturePage) {
  return <div className="space-y-8"><PageHeader title={title} description={description} /><Section><div className="grid grid-cols-3 gap-5"><CardMetric title="Status" description="Componente reservado para integrações futuras." /><CardMetric title="Atualização" description="Área sem lógica de negócio nesta sprint." /><CardMetric title="Cobertura" description="Estrutura preparada para evolução modular." /></div></Section><Section className="grid grid-cols-3 gap-5"><div className="col-span-2"><CardChart title={`${title} · Workspace`} /></div><CardPremium className="p-5"><h3 className="font-semibold">Próximos conteúdos</h3><p className="mt-3 text-sm leading-6 text-muted">Espaço preparado para cards, gráficos e módulos específicos em sprints futuras.</p><div className="mt-6"><Status label="Sem dados conectados" /></div></CardPremium></Section><CardAlert title="Sprint 0" description="Nenhuma regra de negócio, algoritmo, API, IA ou banco de dados foi implementado." /></div>;
}
