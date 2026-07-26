# K6 Initial Level Performance Testing

This project contains a set of basic k6 performance test scripts for a sample web application.

## Scripts

- `Scripts/first_k6_script.ts` - basic load test with a simple GET request
- `Scripts/user_groups.ts` - grouped requests for different user flows
- `Scripts/Traffic_distribution.ts` - traffic split across home/news/blog pages
- `Scripts/VUs_rampupanddown.ts` - VU ramp-up and ramp-down scenario

## Run a script

From the project root:

```powershell
k6 run -e BASE_URL=https://test.k6.io .\Scripts\user_groups.ts
```

## Notes

The scripts use the k6 reporter for HTML summaries and are configured for local execution in this workspace.
