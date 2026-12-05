export interface PracticeArea {
  id: string;
  number: string;
  title: string;
  summary: string;
  placeholder: boolean;
}

export const practiceSection = {
  index: "02",
  title: "Faaliyet alanları",
  intro:
    "Gerçek faaliyet alanları daha sonra belirlenecektir. Aşağıdaki satırlar sayfa düzeni için eklenmiş örneklerdir.",
} as const;

export const practiceAreas = [
  {
    id: "sample-01",
    number: "01",
    title: "Örnek faaliyet alanı",
    summary: "Yer tutucu açıklama.",
    placeholder: true,
  },
  {
    id: "sample-02",
    number: "02",
    title: "Örnek faaliyet alanı",
    summary: "Yer tutucu açıklama. Metin daha sonra yazılacaktır.",
    placeholder: true,
  },
  {
    id: "sample-03",
    number: "03",
    title: "Örnek faaliyet alanı",
    summary: "Yer tutucu açıklama.",
    placeholder: true,
  },
  {
    id: "sample-04",
    number: "04",
    title: "Örnek faaliyet alanı",
    summary: "Yer tutucu açıklama. Bu başlık örnek amaçlıdır.",
    placeholder: true,
  },
] as const satisfies readonly PracticeArea[];
