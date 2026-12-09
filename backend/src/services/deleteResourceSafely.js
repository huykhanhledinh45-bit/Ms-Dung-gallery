async function deleteResourceSafely(supabase, resource) {
  const { data: deletedResource, error: deleteMetadataError } = await supabase
    .from("resources")
    .delete()
    .eq("id", resource.id)
    .select("id")
    .maybeSingle();

  if (deleteMetadataError) {
    return { ok: false, stage: "metadata", error: deleteMetadataError };
  }

  if (!deletedResource) {
    return { ok: false, stage: "missing" };
  }

  let deleteStorageError;

  try {
    const result = await supabase.storage
      .from("resources")
      .remove([resource.storage_path]);
    deleteStorageError = result.error;
  } catch (error) {
    deleteStorageError = error;
  }

  if (!deleteStorageError) {
    return { ok: true };
  }

  let restoreMetadataError;

  try {
    const result = await supabase.from("resources").insert(resource);
    restoreMetadataError = result.error;
  } catch (error) {
    restoreMetadataError = error;
  }

  return {
    ok: false,
    stage: restoreMetadataError ? "restore" : "storage",
    storageError: deleteStorageError,
    restoreError: restoreMetadataError,
  };
}

module.exports = deleteResourceSafely;
