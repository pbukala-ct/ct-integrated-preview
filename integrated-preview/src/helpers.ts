import { ApolloError } from '@apollo/client';
import { ApplicationRuntimeEnvironment } from '@commercetools-frontend/constants';

export const getErrorMessage = (error: ApolloError) =>
  error.graphQLErrors?.map((e) => e.message).join('\n') || error.message;

export const retrievePreviewHost = (
  environment: ApplicationRuntimeEnvironment,
  projectKey: string
) => {
  let previewHost = '';

  if ('previewHosts' in environment) {
    const previewHosts: Array<{ projectKey: string; previewHost: string }> =
      JSON.parse((environment.previewHosts as string) || '[]');
    const host = previewHosts.find((item) => item.projectKey === projectKey);
    if (host) {
      return host.previewHost;
    }
  }
  return previewHost;
};
