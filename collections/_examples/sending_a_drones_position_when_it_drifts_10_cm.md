---
published: false
title: 'A drone that sends its position to a remote controller only when the position has drifted $10$ cm from the last position sent'
level: undergraduate
is: [event_triggered_control]
is_not: [self_triggered_control]
why:
  event_triggered_control: >-
    A drone that sends its position whenever the position has drifted $10$ cm from the last position sent uses event-triggered control, because the drone measures its position all of the time and sends an update when the drift reaches $10$ cm.
  self_triggered_control: >-
    A drone that sends its position whenever the position has drifted $10$ cm does not use self-triggered control, because the time of each update is not scheduled in advance: the time depends on measurements made after the last update.
---
