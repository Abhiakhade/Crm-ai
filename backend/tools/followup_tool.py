def generate_followup(sentiment):

    if sentiment.lower() == "positive":
        return "Schedule product demo next week"

    if sentiment.lower() == "negative":
        return "Share additional clinical information"

    return "Follow up in 2 weeks"