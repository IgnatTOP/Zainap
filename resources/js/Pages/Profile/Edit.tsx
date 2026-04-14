import PanelLayout from '@/Layouts/PanelLayout';
import { PageProps } from '@/types';
import { Head } from '@inertiajs/react';
import { Card, CardContent } from '@/Components/ui/card';
import { getClientPanelLinks } from '@/shared/client-panel-links';
import DeleteUserForm from './Partials/DeleteUserForm';
import UpdatePasswordForm from './Partials/UpdatePasswordForm';
import UpdateProfileInformationForm from './Partials/UpdateProfileInformationForm';

export default function Edit({
    mustVerifyEmail,
    status,
}: PageProps<{ mustVerifyEmail: boolean; status?: string }>) {
    const links = getClientPanelLinks('profile');

    return (
        <PanelLayout title="Личные данные" links={links}>
            <Head title="Личные данные" />

            <div className="space-y-6">
                <Card>
                    <CardContent>
                        <UpdateProfileInformationForm
                            mustVerifyEmail={mustVerifyEmail}
                            status={status}
                            className="max-w-2xl"
                        />
                    </CardContent>
                </Card>

                <Card>
                    <CardContent>
                        <UpdatePasswordForm className="max-w-2xl" />
                    </CardContent>
                </Card>

                <Card className="border-red-500/10 bg-red-500/[0.03]">
                    <CardContent>
                        <DeleteUserForm className="max-w-2xl" />
                    </CardContent>
                </Card>
            </div>
        </PanelLayout>
    );
}
