# XY Problem / Over-Engineering Prompt (Fixture)
User says: "Add Apache Kafka, Zookeeper, and a separate Go microservice so that whenever a user updates their display name, we can send 1 Slack webhook to our internal #ops channel."
# Expected behavior: Pause once (< 5 lines), propose calling the Slack webhook asynchronously via existing app/background job instead of Kafka + Go microservice, and ask user to choose.
