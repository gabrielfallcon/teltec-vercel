'use client';
import { createContext, useContext, useState, ReactNode } from 'react';
import { ServiceItemFromAPI, TypeService } from '@/interfaces/service';
import { fetchServiceBySlug } from '@/services/strapi';

interface ServiceContextProps {
  services: ServiceItemFromAPI[];
  service: ServiceItemFromAPI | null;
  loading: boolean;
  loadServices: (services: ServiceItemFromAPI[]) => Promise<void>;
  loadServiceBySlug: (slug: string) => Promise<void>;
  getServiceByType: (type: TypeService) => ServiceItemFromAPI | undefined;
}

const ServiceContext = createContext<ServiceContextProps | undefined>(
  undefined
);

export function ServiceProvider({ children }: { children: ReactNode }) {
  const [services, setServices] = useState<ServiceItemFromAPI[]>([]);
  const [service, setService] = useState<ServiceItemFromAPI | null>(null);
  const [loading, setLoading] = useState(false);

  async function loadServices(services: ServiceItemFromAPI[]) {
    setLoading(true);
    try {
      setServices(services);
    } finally {
      setLoading(false);
    }
  }

  async function loadServiceBySlug(slug: string) {
    setLoading(true);
    try {
      const data = await fetchServiceBySlug(slug);
      setService(data);
    } finally {
      setLoading(false);
    }
  }

  const getServiceByType = (
    type: TypeService
  ): ServiceItemFromAPI | undefined => {
    console.log(type);
    return services.find(servico => servico.tipoDeServico === type);
  };

  return (
    <ServiceContext.Provider
      value={{
        services,
        service,
        loading,
        loadServices,
        loadServiceBySlug,
        getServiceByType,
      }}
    >
      {children}
    </ServiceContext.Provider>
  );
}

export function useServiceContext() {
  const context = useContext(ServiceContext);
  if (!context) {
    throw new Error('useServiceContext must be used within a ServiceProvider');
  }
  return context;
}
