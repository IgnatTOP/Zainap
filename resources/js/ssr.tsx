import { createInertiaApp } from '@inertiajs/react';
import createServer from '@inertiajs/react/server';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import ReactDOMServer from 'react-dom/server';
import { route } from '../../vendor/tightenco/ziggy';

const appName = import.meta.env.VITE_APP_NAME || 'ZAYNAP YAMAN';

createServer((page) =>
    createInertiaApp({
        page,
        render: ReactDOMServer.renderToString,
        title: (title) => `${title} - ${appName}`,
        resolve: (name) =>
            resolvePageComponent(
                `./Pages/${name}.tsx`,
                import.meta.glob('./Pages/**/*.tsx'),
            ),
        setup: ({ App, props }) => {
            /* eslint-disable */
            (global as { route?: unknown }).route = ((name: string, params?: unknown, absolute?: boolean) =>
                route(name as never, params as never, absolute, {
                    ...page.props.ziggy,
                    location: new URL(page.props.ziggy.location),
                })) as unknown;
            /* eslint-enable */

            return <App {...props} />;
        },
    }),
);
