import supabase from "./supabase";

const BUCKET_NAME = process.env.SUPABASE_BUCKET || "avatars";

export interface SupabaseHealthResult {
  ok: boolean;
  urlConfigured: boolean;
  keyConfigured: boolean;
  connection: boolean;
  bucketName: string;
  bucketExists: boolean;
  buckets: string[];
  filesInBucket?: number;
  error?: string;
  timestamp: string;
}

export const checkSupabaseConnection = async (): Promise<SupabaseHealthResult> => {
  const result: SupabaseHealthResult = {
    ok: false,
    urlConfigured: !!process.env.SUPABASE_URL,
    keyConfigured: !!process.env.SUPABASE_SERVICE_KEY,
    connection: false,
    bucketName: BUCKET_NAME,
    bucketExists: false,
    buckets: [],
    timestamp: new Date().toISOString(),
  };

  console.log("═══════════════════════════════════════════════");
  console.log("🔌 Verificando conexión con Supabase...");
  console.log(`   URL configurada:  ${result.urlConfigured ? "✅" : "❌"}`);
  console.log(`   KEY configurada:  ${result.keyConfigured ? "✅" : "❌"}`);
  console.log(`   Bucket esperado:  ${BUCKET_NAME}`);
  console.log("═══════════════════════════════════════════════");

  if (!result.urlConfigured || !result.keyConfigured) {
    result.error = "Faltan variables de entorno SUPABASE_URL o SUPABASE_SERVICE_KEY";
    console.error(` ${result.error}`);
    return result;
  }

  try {
    // 1) Listar buckets → confirma conexión + credenciales
    const { data: buckets, error: bucketsError } = await supabase.storage.listBuckets();

    if (bucketsError) {
      result.error = bucketsError.message;
      console.error(" Error listando buckets:", bucketsError.message);
      return result;
    }

    result.connection = true;
    result.buckets = buckets?.map((b) => b.name) ?? [];
    result.bucketExists = result.buckets.includes(BUCKET_NAME);

    console.log("Conexión establecida con Supabase Storage");
    console.log(`Buckets disponibles: [${result.buckets.join(", ") || "ninguno"}]`);

    if (!result.bucketExists) {
      console.warn(`El bucket "${BUCKET_NAME}" NO existe. Créalo en Supabase → Storage.`);
      result.error = `Bucket "${BUCKET_NAME}" no encontrado`;
      return result;
    }

    console.log(`Bucket "${BUCKET_NAME}" encontrado`);

    // 2) Listar archivos del bucket → confirma permisos de lectura
    const { data: files, error: listError } = await supabase.storage
      .from(BUCKET_NAME)
      .list("", { limit: 1000 });

    if (listError) {
      result.error = listError.message;
      console.error(" Error listando archivos del bucket:", listError.message);
      return result;
    }

    result.filesInBucket = files?.length ?? 0;
    result.ok = true;

    console.log(`Acceso al bucket OK. Archivos: ${result.filesInBucket}`);
    console.log("═══════════════════════════════════════════════");
    console.log("Supabase listo para usarse");
    console.log("═══════════════════════════════════════════════");

    return result;
  } catch (error) {
    const err = error as Error;
    result.error = err.message;
    console.error(" Error inesperado verificando Supabase:", err.message);
    return result;
  }
};