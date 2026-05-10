
def edit_interaction(existing_data, updates):

    updated_data = {
        **existing_data,
        **updates
    }

    return updated_data