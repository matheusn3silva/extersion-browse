import type IExtersion from "@/interfaces/IExtersion";

async function getDataUrl<T>(url: string) {
    const response = await fetch(url)
    return response.json() as T
}

export async function getExtersion() {
    return getDataUrl<IExtersion[]>('https://gist.githubusercontent.com/matheusn3silva/21cb6b4511df930380712731b70f3161/raw/881bbf6e40fc6d1b7730adc3f70b2c3be671ad7a/extension.json');
}