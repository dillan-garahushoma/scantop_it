# Typography recommendation
Recommend **Schibsted Grotesk display + Public Sans body**. The display’s compact, slightly unusual rhythm adds character to “Technology. Put to work.” without a decorative tech costume. Public Sans keeps model identifiers, form labels and quantities straightforward. The two new Latin variable files total **73,584 bytes**. Keep Manrope as the low-risk incumbent option; Public Sans alone is the viable new single-family fallback if the client prioritizes one request and uniform task typography.

All six shortlisted families were actually rendered at desktop and mobile in [the specimen laboratory](../experiments/type.html), with identical content, widths and display sizes. The paired-body toggle compares each display against the same Public Sans reading layer. Scores below are design judgments, not statistically measured user preference. Weights: brand 25%, display 20%, product/spec 20%, mobile/forms 15%, payload 10%, licensing/ownership 10%.

| Family | Brand | Display | Product/spec | Mobile/form | Payload | Licence | Weighted /10 |
|---|---|---|---|---|---|---|---|
| Manrope | 6.8 | 7.5 | 8.6 | 8.7 | 9.2 | 10 | 8.14 |
| Schibsted Grotesk | 8.8 | 8.9 | 8.7 | 8.6 | 8.0 | 10 | 8.81 |
| Instrument Sans | 7.1 | 8.0 | 8.9 | 9.0 | 9.2 | 10 | 8.43 |
| Public Sans | 6.4 | 7.2 | 9.4 | 9.5 | 9.5 | 10 | 8.29 |
| Bricolage Grotesque | 8.7 | 8.7 | 7.6 | 7.6 | 8.4 | 10 | 8.41 |
| IBM Plex Sans | 7.6 | 7.5 | 9.1 | 9.0 | 8.1 | 10 | 8.38 |

Instrument Sans is efficient and easy to read but less distinctive; it is a credible conservative challenger. Manrope remains familiar and readable but does less to distinguish V2 from the baseline. Public Sans excels at operational reading yet gives the campaign a more institutional voice. Bricolage is memorable but its expressive shapes attract attention away from model/specification scanning. Plex gives model identifiers a convincing technical texture, although using it throughout makes the campaign feel more industrial than desirable.

Actual browser FontFace status is in [capture metrics](../validation/lab-capture-10.json). All six loaded; no commercial font name masks a fallback. Campaign sizes are 88px maximum for A, 48px mobile and 44px narrow, refined against content rather than adopting the mandate’s 112px upper hypothesis. The full six-font comparison itself produced a 0.138 CLS sample at 375px before fonts settled; settled specimen captures are valid, but this comparison page is not a production loading strategy. A production pairing needs explicit preload/subset and fallback-metric validation after approval.

No production font or licence commitment has changed.
