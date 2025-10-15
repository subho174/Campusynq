"use client";

import { useEffect, useState } from "react";
import {
  Card,
  CardHeader,
  CardBody,
  Button,
  Select,
  SelectItem,
  Divider,
} from "@heroui/react";
import { Sparkles } from "lucide-react";
import {
  getRegisteredElectives,
  submitPreference,
} from "@/src/actions/elective";
import useShowToast from "@/src/utils/showToast";

export default function ElectivePreferenceForm() {
  const [preferences, setPreferences] = useState<string[]>(Array(5).fill(""));
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [electives, setelectives] = useState<{ _id: string; title: string }[]>(
    []
  );
  const showToast = useShowToast();

  useEffect(() => {
    const getElectivesData = async () => {
      const { data } = await getRegisteredElectives();

      if (data) setelectives(data);
    };

    getElectivesData();
  }, []);

  const handleSelect = (index: number, value: string) => {
    const newPrefs = [...preferences];
    newPrefs[index] = value;
    setPreferences(newPrefs);
  };

  const handleSubmit = async () => {
    const chosen = preferences.filter(Boolean);
    const hasDuplicates = new Set(chosen).size !== chosen.length;

    if (hasDuplicates) {
      showToast("Each elective must be unique", "warning");
      return;
    }

    if (chosen.length < 5) {
      showToast("Please select all preferences", "warning");
      return;
    }

    setIsSubmitting(true);

    const { status, message } = await submitPreference(
      preferences.map((p) => ({ electiveId: p }))
    );
    showToast(message, status);
    setIsSubmitting(false);

    // TODO: do something to prevent student from submitting further preferences from ui
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 p-6">
      <Card className="bg-content2 border border-neutral-800 shadow-lg">
        <CardHeader className="flex flex-col items-center gap-2">
          <Sparkles className="text-blue-500" size={28} />
          <h1 className="text-2xl font-semibold text-center">
            Elective Preference Form
          </h1>
          <p className="text-sm text-gray-400 text-center">
            Select your electives in order of preference
          </p>
        </CardHeader>

        <Divider />

        <CardBody className="space-y-5">
          {preferences.map((pref, index) => (
            <Select
              key={index}
              label={`Preference ${index + 1}`}
              placeholder="Select elective"
              selectedKeys={pref ? [pref] : []}
              onSelectionChange={(keys) =>
                handleSelect(index, Array.from(keys)[0] as string)
              }
              className="max-w-full"
            >
              {electives.map(({ _id, title }) => (
                <SelectItem
                  key={_id}
                  isDisabled={preferences.includes(_id) && pref !== _id}
                >
                  {title}
                </SelectItem>
              ))}
            </Select>
          ))}

          <Divider className="my-4" />

          <Button
            color="primary"
            disabled={!preferences.length || isSubmitting}
            isLoading={isSubmitting}
            onPress={handleSubmit}
            className="font-semibold"
          >
            Submit Preferences
          </Button>
        </CardBody>
      </Card>
    </div>
  );
}
