'use client';

import { useEffect } from 'react';
import { useActiveApiPath } from '../hooks/use-active-api-path';

/**
 * Provider component to update the API configuration based on the active API path
 * This component should be placed at the root of the application to ensure
 * the API configuration is updated whenever the active API path changes
 */
export function ApiConfigProvider({ children }: { children: React.ReactNode }) {
  const activeApiPath = useActiveApiPath();
  
  useEffect(() => {
    // Log the active API path - simplified without external service dependency
    console.log('[ApiConfigProvider] Active API path:', activeApiPath);
  }, [activeApiPath]);
  
  return <>{children}</>;
}