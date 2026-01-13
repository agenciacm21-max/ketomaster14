
import React from 'react';

export const MEDICAL_CONTRAINDICATIONS = [
  "Diabetes Tipo 1",
  "Doença Renal Crônica",
  "Insuficiência Hepática",
  "Distúrbios Alimentares Históricos",
  "Gravidez ou Amamentação",
  "Pós-Cirurgia Bariátrica recente",
  "Doenças Cardiovasculares Graves"
];

export const ACTIVITY_LEVELS = [
  { value: 'sedentary', label: 'Sedentário', desc: 'Trabalho de escritório, pouco exercício' },
  { value: 'light', label: 'Levemente Ativo', desc: 'Exercício leve 1-3 dias/semana' },
  { value: 'moderate', label: 'Moderadamente Ativo', desc: 'Exercício moderado 3-5 dias/semana' },
  { value: 'active', label: 'Muito Ativo', desc: 'Exercício intenso 6-7 dias/semana' },
  { value: 'very-active', label: 'Extra Ativo', desc: 'Atleta ou trabalho físico pesado' }
];

export const GOALS = [
  { value: 'weight-loss', label: 'Perda de Peso', icon: '🔥' },
  { value: 'muscle-gain', label: 'Ganho de Massa', icon: '💪' },
  { value: 'maintenance', label: 'Manutenção', icon: '⚖️' },
  { value: 'health', label: 'Foco em Saúde/Clareza Mental', icon: '🧠' }
];

export const DIETARY_RESTRICTIONS = [
  "Sem Glúten",
  "Sem Lactose",
  "Vegano (Keto Vegano)",
  "Vegetariano (Keto Vegetariano)",
  "Sem Ovos",
  "Sem Castanhas/Nozes",
  "Sem Peixes/Frutos do Mar"
];
