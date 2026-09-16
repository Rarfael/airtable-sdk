# Airtable SDK feature factory

from airtable_sdk.feature.base_feature import AirtableBaseFeature
from airtable_sdk.feature.debug_feature import AirtableDebugFeature
from airtable_sdk.feature.idempotency_feature import AirtableIdempotencyFeature
from airtable_sdk.feature.metrics_feature import AirtableMetricsFeature
from airtable_sdk.feature.paging_feature import AirtablePagingFeature
from airtable_sdk.feature.ratelimit_feature import AirtableRatelimitFeature
from airtable_sdk.feature.retry_feature import AirtableRetryFeature
from airtable_sdk.feature.test_feature import AirtableTestFeature
from airtable_sdk.feature.timeout_feature import AirtableTimeoutFeature


_FEATURES = {
    "base": lambda: AirtableBaseFeature(),
    "debug": lambda: AirtableDebugFeature(),
    "idempotency": lambda: AirtableIdempotencyFeature(),
    "metrics": lambda: AirtableMetricsFeature(),
    "paging": lambda: AirtablePagingFeature(),
    "ratelimit": lambda: AirtableRatelimitFeature(),
    "retry": lambda: AirtableRetryFeature(),
    "test": lambda: AirtableTestFeature(),
    "timeout": lambda: AirtableTimeoutFeature(),
}


def _make_feature(name):
    factory = _FEATURES.get(name)
    if factory is not None:
        return factory()
    return _FEATURES["base"]()


# True when this SDK was generated with the named feature class - the
# constructor's tolerance for extend-carried features reads this (an
# active name with no generated class must not become a BaseFeature
# stray when an extend instance carries it).
def _has_feature(name):
    return name in _FEATURES
