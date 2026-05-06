# Stage 1 - Priority Inbox System

## Approach

- Notifications are fetched from API.
- Since API is protected (401 Unauthorized), fallback mock data was used based on provided dataset.

## Priority Logic

Priority is determined by:

1. Type Weight:
   - Placement (3)
   - Event (2)
   - Result (1)

2. Recency:
   - Latest notifications are prioritized.

## Implementation

- Python used for implementation
- Sorting applied based on (weight, timestamp)
- Top 10 notifications extracted

## Complexity

- Current approach: O(n log n)
- Sorting-based solution

## Optimization

- For real-time incoming notifications:
  - Use Min Heap of size N
  - Complexity: O(n log k)

## Edge Cases Handled

- API failure handled
- Missing fields handled
- Invalid timestamps handled
- Less than N notifications handled

## Improvements

- Real-time streaming using queues
- WebSocket integration
- Pagination support

## Conclusion

The system ensures efficient prioritization of important notifications and is scalable for real-time scenarios.