# Griffin IT Consulting | Infrastructure change review
## Add capacity to an API during peak demand

**Illustrative report.** The workload, unit rate and acceptance threshold below are fictional. This example uses no customer data or AWS account access.

### Decision for the engineering lead

Test a third ECS task during the daily peak before approving a permanent increase. Assign the test to the platform engineer. The service owner decides whether the results justify the additional spend.

### Cost assumptions

Two tasks currently run continuously. Compare a third task running four hours a day with a third running continuously. Use a 30-day month and an illustrative compute rate of USD 0.05 per task-hour. Substitute the workload’s region, operating system, CPU and memory prices for a real estimate.

| Capacity | Task-hours per month | Monthly compute | Change from baseline |
| --- | ---: | ---: | ---: |
| Two continuous tasks | 1,440 | USD 72 | Baseline |
| Third task for four hours a day | 1,560 | USD 78 | +USD 6 |
| Three continuous tasks | 2,160 | USD 108 | +USD 36 |

This estimate covers compute only. Network traffic, logging, load balancing, taxes and discounts are outside its scope. Scheduling is appropriate only if the peak is predictable.

### What to test

1. Replay the same peak workload in a test environment with two tasks, then three. Keep the image, dataset and request rate the same.
2. Record 95th-percentile latency, error rate and the time a new task takes to become healthy. Check the service role and security groups for unintended changes.
3. For this example, accept the extra task if p95 latency stays below 300 ms throughout the peak, the error rate does not rise above baseline and the task is healthy before the peak begins.

### Approval and rollback

The service owner reviews the two test records and the cost comparison. If the criteria are met, approve a scheduled pilot and compare actual billed usage with the estimate. If the test fails, restore the previous desired count and schedule in the test environment and investigate the bottleneck. A production change requires separate approval.

Griffin™ · emanuelgm1998@gmail.com
