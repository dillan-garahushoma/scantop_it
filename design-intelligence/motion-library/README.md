# Motion and dependency trade-offs
| Approach | Complexity / payload | Maintenance / accessibility | Cost / lock-in | Decision |
|---|---|---|---|---|
| CSS + SVG | No library request; one1.8s dash-path sequence and short selection/hover transitions | Simple scope; static default content, media-query reduced motion and native controls | Platform-native; original source | Selected for the lab |
| Existing Radix | Already in production dependency graph | Strong modal primitive; preserve installed integration during any approved migration | Open source; React coupling | Preferred production reuse proposal; not modified |
| Motion | Additional React dependency and bundle work | Useful for coordinated state/layout changes; reduced-motion logic still required | Open-source core; version audit needed | Unnecessary for current effects |
| GSAP | Timeline/ScrollTrigger orchestration and extra code | Powerful timelines; cleanup and reduced-motion responsibilities remain | Verify current licence/terms, do not rely on old free/commercial assumptions | No need demonstrated |
| WebGL / 3D runtime | Largest implementation, GPU and fallback burden | Device variance, controls and accessibility need separate design | Engine/tool and hosting complexity | Rejected; layered assets/SVG explain the relationship adequately |

These are architectural trade-offs, not measured bundle-size claims for libraries that were never installed. No Motion, GSAP, Lenis or WebGL dependency is present in the lab. Their mention in the old playbook was not proof of installation.

The process path plays once when the section enters view, settles at its completed state and has an optional replay. Reduced motion removes the animation; every stage stays readable. Image hover is a small scale change. No autoplay hero, marquee, shimmer, counters, sound or scroll interception. The exploded alternative highlights selected equipment without fading everything else to illegibility.
