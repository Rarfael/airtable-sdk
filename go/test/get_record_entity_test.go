package sdktest

import (
	"encoding/json"
	"os"
	"path/filepath"
	"runtime"
	"strings"
	"testing"
	"time"

	sdk "github.com/voxgig-sdk/airtable-sdk/go"
	"github.com/voxgig-sdk/airtable-sdk/go/core"

	vs "github.com/voxgig-sdk/airtable-sdk/go/utility/struct"
)

func TestGetRecordEntity(t *testing.T) {
	t.Run("instance", func(t *testing.T) {
		testsdk := sdk.TestSDK(nil, nil)
		ent := testsdk.GetRecord(nil)
		if ent == nil {
			t.Fatal("expected non-nil GetRecordEntity")
		}
	})

	t.Run("basic", func(t *testing.T) {
		setup := get_recordBasicSetup(nil)
		// Per-op sdk-test-control.json skip — basic test exercises a flow
		// with multiple ops; skipping any op skips the whole flow.
		_mode := "unit"
		if setup.live {
			_mode = "live"
		}
		for _, _op := range []string{"load"} {
			if _shouldSkip, _reason := isControlSkipped("entityOp", "get_record." + _op, _mode); _shouldSkip {
				if _reason == "" {
					_reason = "skipped via sdk-test-control.json"
				}
				t.Skip(_reason)
				return
			}
		}
		// The basic flow consumes synthetic IDs from the fixture. In live mode
		// without an *_ENTID env override, those IDs hit the live API and 4xx.
		if setup.syntheticOnly {
			t.Skip("live entity test uses synthetic IDs from fixture — set AIRTABLE_TEST_GET_RECORD_ENTID JSON to run live")
			return
		}
		client := setup.client

		// Bootstrap entity data from existing test data (no create step in flow).
		getRecordRef01DataRaw := vs.Items(core.ToMapAny(vs.GetPath(setup.data, "existing.get_record")))
		var getRecordRef01Data map[string]any
		if len(getRecordRef01DataRaw) > 0 {
			getRecordRef01Data = core.ToMapAny(getRecordRef01DataRaw[0][1])
		}
		// Discard guards against Go's unused-var check when the flow's steps
		// happen not to consume the bootstrap data (e.g. list-only flows).
		_ = getRecordRef01Data

		// LOAD
		getRecordRef01Ent := client.GetRecord(nil)
		getRecordRef01MatchDt0 := map[string]any{
			"id": getRecordRef01Data["id"],
		}
		getRecordRef01DataDt0Loaded, err := getRecordRef01Ent.Load(getRecordRef01MatchDt0, nil)
		if err != nil {
			t.Fatalf("load failed: %v", err)
		}
		getRecordRef01DataDt0LoadResult := core.ToMapAny(entityData(getRecordRef01DataDt0Loaded))
		if getRecordRef01DataDt0LoadResult == nil {
			t.Fatal("expected load result to be a map")
		}
		if getRecordRef01DataDt0LoadResult["id"] != getRecordRef01Data["id"] {
			t.Fatal("expected load result id to match")
		}

	})
}

func get_recordBasicSetup(extra map[string]any) *entityTestSetup {
	loadEnvLocal()

	_, filename, _, _ := runtime.Caller(0)
	dir := filepath.Dir(filename)

	entityDataFile := filepath.Join(dir, "..", "..", ".sdk", "test", "entity", "get_record", "GetRecordTestData.json")

	entityDataSource, err := os.ReadFile(entityDataFile)
	if err != nil {
		panic("failed to read get_record test data: " + err.Error())
	}

	var entityData map[string]any
	if err := json.Unmarshal(entityDataSource, &entityData); err != nil {
		panic("failed to parse get_record test data: " + err.Error())
	}

	options := map[string]any{}
	options["entity"] = entityData["existing"]

	client := sdk.TestSDK(options, extra)

	// Generate idmap via transform, matching TS pattern.
	idmap, _ := vs.Transform(
		[]any{"get_record01", "get_record02", "get_record03", "base01", "table01"},
		map[string]any{
			"`$PACK`": []any{"", map[string]any{
				"`$KEY`": "`$COPY`",
				"`$VAL`": []any{"`$FORMAT`", "upper", "`$COPY`"},
			}},
		},
	)

	// Detect ENTID env override before envOverride consumes it. When live
	// mode is on without a real override, the basic test runs against synthetic
	// IDs from the fixture and 4xx's. Surface this so the test can skip.
	entidEnvRaw := os.Getenv("AIRTABLE_TEST_GET_RECORD_ENTID")
	idmapOverridden := entidEnvRaw != "" && strings.HasPrefix(strings.TrimSpace(entidEnvRaw), "{")

	env := envOverride(map[string]any{
		"AIRTABLE_TEST_GET_RECORD_ENTID": idmap,
		"AIRTABLE_TEST_LIVE":      "FALSE",
		"AIRTABLE_TEST_EXPLAIN":   "FALSE",
		"AIRTABLE_APIKEY":         "",
	})

	idmapResolved := core.ToMapAny(env["AIRTABLE_TEST_GET_RECORD_ENTID"])
	if idmapResolved == nil {
		idmapResolved = core.ToMapAny(idmap)
	}

	if env["AIRTABLE_TEST_LIVE"] == "TRUE" {
		// An empty map, not a nil one: Merge returns nil when its last entry
		// is nil, and BasicSetup is normally called with no extras - so a
		// bare nil silently discarded the apikey and server values below.
		extraOpts := extra
		if extraOpts == nil {
			extraOpts = map[string]any{}
		}

		mergedOpts := vs.Merge([]any{
			// liveClientOptions() FIRST, so the generated fields below win:
			// sdk-test-control.json's test.client.options adds to the live
			// client, it does not redirect it.
			liveClientOptions(),
			map[string]any{
				"apikey": env["AIRTABLE_APIKEY"],
			},
			extraOpts,
		})
		client = sdk.NewAirtableSDK(core.ToMapAny(mergedOpts))
	}

	live := env["AIRTABLE_TEST_LIVE"] == "TRUE"
	return &entityTestSetup{
		client:        client,
		data:          entityData,
		idmap:         idmapResolved,
		env:           env,
		explain:       env["AIRTABLE_TEST_EXPLAIN"] == "TRUE",
		live:          live,
		syntheticOnly: live && !idmapOverridden,
		now:           time.Now().UnixMilli(),
	}
}
