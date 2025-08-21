import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FormField } from "./FormField";

type PersonalData = {
  firstName: string;
  lastName: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  bio: string;
};

interface PersonalInfoFormProps {
  isEditing: boolean;
  data: PersonalData;
  handleInputChange: (field: keyof PersonalData, value: string) => void;
}

export const PersonalInfoForm = ({
  isEditing,
  data,
  handleInputChange,
}: PersonalInfoFormProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Personal Information</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {isEditing ? (
          <>
            <div className="grid grid-cols-2 gap-4">
              <FormField isEditing label="First Name" value={data.firstName}>
                <Input
                  id="First Name"
                  value={data.firstName}
                  onChange={(e) =>
                    handleInputChange("firstName", e.target.value)
                  }
                />
              </FormField>
              <FormField isEditing label="Last Name" value={data.lastName}>
                <Input
                  id="Last Name"
                  value={data.lastName}
                  onChange={(e) =>
                    handleInputChange("lastName", e.target.value)
                  }
                />
              </FormField>
            </div>
            <FormField isEditing label="Professional Title" value={data.title}>
              <Input
                id="Professional Title"
                value={data.title}
                onChange={(e) => handleInputChange("title", e.target.value)}
              />
            </FormField>
            <FormField isEditing label="Email" value={data.email}>
              <Input
                id="Email"
                type="email"
                value={data.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
              />
            </FormField>
            <FormField isEditing label="Phone" value={data.phone}>
              <Input
                id="Phone"
                value={data.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
              />
            </FormField>
            <FormField isEditing label="Location" value={data.location}>
              <Input
                id="Location"
                value={data.location}
                onChange={(e) => handleInputChange("location", e.target.value)}
              />
            </FormField>
            <FormField isEditing label="Bio" value={data.bio}>
              <Textarea
                id="Bio"
                value={data.bio}
                onChange={(e) => handleInputChange("bio", e.target.value)}
                rows={4}
              />
            </FormField>
          </>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-4">
              <FormField isEditing={false} label="Email" value={data.email}>
                <></>
              </FormField>
              <FormField isEditing={false} label="Phone" value={data.phone}>
                <></>
              </FormField>
            </div>
            <FormField isEditing={false} label="About" value={data.bio}>
              <></>
            </FormField>
          </>
        )}
      </CardContent>
    </Card>
  );
};
