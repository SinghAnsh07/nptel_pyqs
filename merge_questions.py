import json

def merge_questions():
    # Load original questions
    with open('mcq-app/src/questions.json', 'r', encoding='utf-8') as f:
        original_questions = json.load(f)
        
    # Add category to original questions
    for q in original_questions:
        q['category'] = 'Assignment'
        
    # Load external questions
    with open('arya_data.json', 'r', encoding='utf-8') as f:
        external_data = json.load(f)
        
    next_id = len(original_questions) + 1
    
    # Process external questions
    for week_key, questions_list in external_data.items():
        for item in questions_list:
            options_dict = {}
            letters = ['A', 'B', 'C', 'D', 'E', 'F']
            correct_letter = ""
            
            for i, opt in enumerate(item['options']):
                if i < len(letters):
                    options_dict[letters[i]] = opt
                    if opt == item['answer']:
                        correct_letter = letters[i]
            
            # If the correct answer wasn't exactly matching (sometimes spacing issues),
            # we try a partial match
            if not correct_letter:
                for i, opt in enumerate(item['options']):
                    if i < len(letters) and opt.strip().lower() == item['answer'].strip().lower():
                        correct_letter = letters[i]
                        
            new_question = {
                "id": next_id,
                "text": item['question'],
                "options": options_dict,
                "correctAnswer": correct_letter,
                "solution": f"From {week_key}",
                "category": "Quiz Questions"
            }
            original_questions.append(new_question)
            next_id += 1

    with open('mcq-app/src/questions.json', 'w', encoding='utf-8') as f:
        json.dump(original_questions, f, indent=4)
        
    print(f"Merged successfully. Total questions: {len(original_questions)}")

if __name__ == '__main__':
    merge_questions()
