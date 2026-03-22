import { AdminFormShell } from "@/components/admin/admin-form-shell";
import { ImportJobCreateForm } from "@/components/admin/import-job-create-form";

export default function NewImportJobPage() {
  return (
    <AdminFormShell
      backHref="/admin/imports"
      backLabel="Back to imports"
      description="Seed an import job with source, expected row volume, and operator notes. This is the first piece of the broader CSV ingestion and dedupe workflow."
      eyebrow="Imports"
      title="Create an import job"
    >
      <ImportJobCreateForm />
    </AdminFormShell>
  );
}
