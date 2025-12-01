export type Tone =
  | "casual"
  | "work"
  | "notice"
  | "exec"
  | "date_male"
  | "date_female"
  | "crush_male"
  | "crush_female";

export type TonePreset = {
  id: Tone;
  label: string;
  helper: string;
  template: string;
};
