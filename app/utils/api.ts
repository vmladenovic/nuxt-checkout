export const useNodeAmbassadorApi = () => {
    const config = useRuntimeConfig(); // Access runtime configuration

    return $fetch.create({
        baseURL: config.public.apiBase,
        credentials: 'include',
    });
}