// Arquivo: src/app/models/task.model.ts (Versão Corrigida)

export interface Task {
  clientName: string;
  visaApplicationType: string;
  clientId: string;
  file: string;
  agency: string;
  agencyContact: string;
  hiringDate: string;
  state: string;
  casvDateTime: string;
  consulateDateTime: string;
  visaCountry: string;
  status: string;
  processStatus: string; 
}

export interface ApiTask extends Task {
  id: string;
}

export interface PedidoFormData {
  id?: string;
  clientName?: string;
  visaApplicationType?: string;
  clientId?: string;
  file?: string;
  agency?: string;
  agencyContact?: string;
  hiringDate?: string;
  state?: string;
  casvDateTime?: string;
  consulateDateTime?: string;
  visaCountry?: string;
  status?: string; 
  processStatus?: string;
  editReason?: string;
}
