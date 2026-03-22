export type AdminActionState = {
  status: "idle" | "success" | "error" | "demo";
  message: string;
  fieldErrors?: Record<string, string[] | undefined>;
};

export const initialAdminActionState: AdminActionState = {
  status: "idle",
  message: "",
};
