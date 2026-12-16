# The span is not how many microdegrees are inside

Edges are inside. The count of integer microdegrees on an axis is the span plus one.

Sample box: south `36000000`, north `44000000`, west `-10000000`, east `4000000`.

| Axis | Span | Inclusive count |
| --- | --- | --- |
| Longitude | `14000000` | `14000001` |
| Latitude | `8000000` | `8000001` |

The northeast corner is inside. A half-open box `[west, east)` would drop that column. This function does not.

A box that is one point — south equals north, west equals east — has span `0` and count `1`. The point is inside. Span `0` is not an empty set.

A box that tries to cross the date line, west `170000000` and east `-170000000`, is inverted. It is not a wrap, and it has no count here.

This is not a map, and it does not read a GPS fix.
