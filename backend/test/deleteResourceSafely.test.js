const assert = require("node:assert/strict");
const test = require("node:test");

const deleteResourceSafely = require("../src/services/deleteResourceSafely");

function createSupabaseMock({
  deleteMetadata = { data: { id: 12 }, error: null },
  deleteStorage = { error: null },
  restoreMetadata = { error: null },
} = {}) {
  const calls = [];

  return {
    calls,
    from(table) {
      assert.equal(table, "resources");

      return {
        delete() {
          return {
            eq(column, value) {
              calls.push(["deleteMetadata", column, value]);
              return {
                select() {
                  return {
                    maybeSingle: async () => deleteMetadata,
                  };
                },
              };
            },
          };
        },
        insert(resource) {
          calls.push(["restoreMetadata", resource]);
          return Promise.resolve(restoreMetadata);
        },
      };
    },
    storage: {
      from(bucket) {
        assert.equal(bucket, "resources");
        return {
          remove: async (paths) => {
            calls.push(["deleteStorage", paths]);
            return deleteStorage;
          },
        };
      },
    },
  };
}

const resource = {
  id: 12,
  title: "Giáo án",
  storage_path: "resources/lesson.pdf",
};

test("keeps the file when deleting its database row fails", async () => {
  const supabase = createSupabaseMock({
    deleteMetadata: { data: null, error: new Error("database unavailable") },
  });

  const result = await deleteResourceSafely(supabase, resource);

  assert.equal(result.ok, false);
  assert.equal(result.stage, "metadata");
  assert.equal(
    supabase.calls.some(([operation]) => operation === "deleteStorage"),
    false,
  );
});

test("does not delete the file if the metadata row disappeared", async () => {
  const supabase = createSupabaseMock({
    deleteMetadata: { data: null, error: null },
  });

  const result = await deleteResourceSafely(supabase, resource);

  assert.deepEqual(result, { ok: false, stage: "missing" });
  assert.equal(
    supabase.calls.some(([operation]) => operation === "deleteStorage"),
    false,
  );
});

test("restores the metadata row if Storage deletion fails", async () => {
  const supabase = createSupabaseMock({
    deleteStorage: { error: new Error("storage unavailable") },
  });

  const result = await deleteResourceSafely(supabase, resource);

  assert.equal(result.ok, false);
  assert.equal(result.stage, "storage");
  assert.deepEqual(
    supabase.calls.find(([operation]) => operation === "restoreMetadata"),
    ["restoreMetadata", resource],
  );
});

test("deletes the file after the metadata row is deleted successfully", async () => {
  const supabase = createSupabaseMock();

  const result = await deleteResourceSafely(supabase, resource);

  assert.deepEqual(result, { ok: true });
  assert.deepEqual(
    supabase.calls.find(([operation]) => operation === "deleteStorage"),
    ["deleteStorage", [resource.storage_path]],
  );
});
