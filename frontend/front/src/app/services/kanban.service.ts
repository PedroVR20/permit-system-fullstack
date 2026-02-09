// ==================================================================
// ARQUIVO: kanban.service.ts (VERSÃO FINAL E COMPLETA)
// ==================================================================
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { tap } from 'rxjs/operators';
import { HttpErrorResponse } from '@angular/common/http';
import { Column, ApiTask, FilterData, PedidoFormData } from '../models';
import { TaskApiService } from './task-api.service';
import { CdkDragDrop } from '@angular/cdk/drag-drop';

@Injectable({
  providedIn: 'root'
} )
export class KanbanService {
  private initialColumns: Column[] = [
    { id: 'aguardando-column', name: 'Aguardando', tasks: [] },
    { id: 'cotado-column', name: 'Cotado', tasks: [] },
    { id: 'uc-column', name: 'UC', tasks: [] },
    { id: 'eventos-column', name: 'Eventos', tasks: [] },
    { id: 'blackout-column', name: 'Blackout', tasks: [] },
    { id: 'bloqueado-column', name: 'Bloqueado', tasks: [] },
    { id: 'sinalizado-column', name: 'Sinalizado', tasks: [] },
    { id: 'especulacao-column', name: 'Especulação', tasks: [] },
    { id: 'vencido-column', name: 'Vencido', tasks: [] },
    { id: 'arquivado-column', name: 'Arquivados', tasks: [] }
  ];

  private columnsSubject = new BehaviorSubject<Column[]>(this.initialColumns);
  public columns$ = this.columnsSubject.asObservable();

  private filterSubject = new BehaviorSubject<FilterData>({ clientName: '', clientId: '', file: '' });
  public filter$ = this.filterSubject.asObservable();

  constructor(private taskApiService: TaskApiService) {
    this.loadTasksFromApi();
  }

  // --- MÉTODOS DE LEITURA E FILTRO ---
  public setFilter(filter: FilterData): void { this.filterSubject.next(filter); }
  public getCurrentFilter(): FilterData { return this.filterSubject.value; }
  public getColumnsValue(): Column[] { return this.columnsSubject.getValue(); }

  public getTaskById(taskId: string): ApiTask | undefined {
    for (const column of this.getColumnsValue()) {
      const foundTask = column.tasks.find(task => task.id === taskId);
      if (foundTask) return foundTask;
    }
    return undefined;
  }

  // --- MÉTODOS DE MODIFICAÇÃO (CRUD) ---
  public loadTasksFromApi(): void {
    this.taskApiService.getTasks().subscribe({
      next: (apiTasks) => this.updateColumnsState(apiTasks),
      error: (err) => console.error('Erro ao carregar tarefas da API:', err)
    });
  }

  private updateColumnsState(apiTasks: ApiTask[]): void {
    const updatedColumns: Column[] = JSON.parse(JSON.stringify(this.initialColumns));
    apiTasks.forEach(apiTask => {
      if (!apiTask.processStatus) {
        console.warn(`AVISO: Tarefa ID ${apiTask.id} vinda da API sem 'processStatus'.`);
      }
      const targetColumn = updatedColumns.find(col => col.name === apiTask.status);
      if (targetColumn) {
        targetColumn.tasks.push(apiTask);
      } else {
        updatedColumns[0].tasks.push(apiTask); // Coluna 'Aguardando'
      }
    });
    this.columnsSubject.next(updatedColumns);
  }

  public addTask(taskData: PedidoFormData): Observable<ApiTask> {
    return this.taskApiService.createTask(taskData).pipe(
      tap(() => this.loadTasksFromApi()) // Recarrega tudo para simplicidade
    );
  }

  public deleteTask(taskId: string, reason: string): Observable<void> {
    return this.taskApiService.deleteTask(taskId, reason).pipe(
      tap(() => this.loadTasksFromApi()) // Recarrega tudo para simplicidade
    );
  }

  public handleDrop(event: CdkDragDrop<ApiTask[]>) {
  if (event.previousContainer !== event.container) {
    const task = event.previousContainer.data[event.previousIndex];
    const newColumn = this.getColumnsValue().find(col => col.id === event.container.id);

    if (task && newColumn) {
      this.updateTask(task.id, { status: newColumn.name }).subscribe({
        error: (err) => console.error('Falha ao mover a tarefa:', err)
      });
    }
  }
}

  // ==================================================================
// SUBSTITUA O SEU MÉTODO ATUAL POR ESTE
// ==================================================================

public updateTask(taskId: string, formData: Partial<PedidoFormData>): Observable<ApiTask> {
  return this.taskApiService.updateTask(taskId, formData as PedidoFormData).pipe(
    tap(updatedTaskFromApi => {
      // A LÓGICA MAIS SIMPLES E SEGURA:
      // 1. A API confirmou a atualização.
      console.log(`[SERVIÇO] API confirmou a atualização para a tarefa ${taskId}.`);
      
      // 2. Em vez de manipular o estado local, simplesmente pedimos os dados frescos da API.
      //    Isso garante que não haverá dados "fantasmas" ou inconsistentes.
      console.log('[SERVIÇO] Recarregando todos os dados da API para garantir 100% de consistência.');
      this.loadTasksFromApi();
    })
  );
}

}
