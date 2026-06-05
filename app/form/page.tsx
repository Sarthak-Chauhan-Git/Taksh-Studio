import { submitClientBrief } from "@/app/actions/form";
import FormWizard from "./FormWizard";

export default function FormPage() {
  return <FormWizard action={submitClientBrief} />;
}
