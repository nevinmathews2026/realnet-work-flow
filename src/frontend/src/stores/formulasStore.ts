import { makeLocalStore } from "@/lib/useLocalStore";

export interface Formula {
  id: string;
  name: string;
  formula: string;
  description: string;
  category: string;
}

export interface FormulaSheet {
  id: string;
  name: string;
  formulas: Formula[];
}

export interface FormulasState {
  sheets: FormulaSheet[];
}

const DEFAULT: FormulasState = { sheets: [] };

const useFormulasStore = makeLocalStore<FormulasState>(
  "rnwf:formulas",
  DEFAULT,
);
export default useFormulasStore;
