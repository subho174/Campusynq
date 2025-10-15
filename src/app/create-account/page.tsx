import NewAccountForm from "@/src/components/forms/NewAccountForm";
import NewSubjectForm from "@/src/components/forms/NewSubjectForm";

const TopicDetailWrapper = async () => (
  <div className="p-4">
    <div className="mt-4 flex gap-4">
      <NewAccountForm />
      <NewSubjectForm />
    </div>
  </div>
);

export default TopicDetailWrapper;
