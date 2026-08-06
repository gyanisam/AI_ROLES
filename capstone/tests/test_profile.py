from careassist.data.profile import SAMPLE, profile_rows


def test_the_seven_checks_find_the_planted_problems():
    p = profile_rows(SAMPLE, key="patient_id")
    assert p["shape"] == (8, 7)
    assert p["duplicate_keys"] == 1                       # p-001 appears twice
    assert p["low_cardinality"]["data_source"] == 1       # useless column
    assert p["numeric_ranges"]["length_of_stay"]["min"] < 0   # impossible value
    assert p["numeric_ranges"]["age"]["max"] > 120            # impossible value
    assert p["missing"]["n_medications"] > 0
    assert 0 < p["class_balance"]["readmitted_30d"] < 0.5     # imbalanced


def test_empty_input_does_not_crash():
    assert "error" in profile_rows([])
