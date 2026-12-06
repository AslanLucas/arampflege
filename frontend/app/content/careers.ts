// Language-neutral shape of the career texts in app/i18n/<locale>/careers.ts.

// Values must match the backend (CreateApplicationRequest.Qualification).
export type Qualification = "pflegefachkraft" | "pflegehilfskraft" | "hauswirtschaft-betreuung" | "ausbildung" | "andere";

export type EmployerPromise = {
  icon: "heart" | "clock" | "euro" | "car" | "training" | "team";
  title: string;
  text: string;
};
