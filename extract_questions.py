import json
import re

def parse_questions():
    with open('esd_text.txt', 'r', encoding='utf-8') as f:
        content = f.read()

    questions = []
    
    # Split the content by "QUESTION" keyword to process each block individually
    blocks = re.split(r'QUESTION \d+:', content)
    
    for block in blocks[1:]: # Skip the first part which is intro
        block = block.strip()
        if not block:
            continue
            
        # Extract Question Text
        # The question text is everything before "A."
        # Note: some start with "Q1. ", some just start with text.
        q_match = re.search(r'^(.*?)(?=A\.)', block, re.DOTALL)
        if not q_match:
            continue
            
        q_text = q_match.group(1).strip()
        # remove "Q1. " or "Q2. " from start if present
        q_text = re.sub(r'^Q\d+\.\s*', '', q_text)
        
        # Extract Options A, B, C, D (and sometimes E)
        options = {}
        # Extract everything between A. and Ans.
        options_block_match = re.search(r'(A\..*?)(?=Ans\.)', block, re.DOTALL)
        if options_block_match:
            opt_text = options_block_match.group(1)
            
            # Find all options A, B, C, D, E
            opt_matches = re.finditer(r'([A-E])\.\s*(.*?)(?=(?:[A-E]\.|$))', opt_text, re.DOTALL)
            for m in opt_matches:
                options[m.group(1)] = m.group(2).strip()
                
        # Extract Answer
        ans_match = re.search(r'Ans\.\s*([A-E])', block)
        correct_answer = ans_match.group(1) if ans_match else ""
        
        # Extract Solution
        sol_match = re.search(r'Solution:(.*?)(?=\n\n|\Z|\*|NPTEL|QUESTION)', block, re.DOTALL)
        solution = sol_match.group(1).strip() if sol_match else ""
        
        # only append if we got the basic parts
        if q_text and options and correct_answer:
            questions.append({
                "id": len(questions) + 1,
                "text": q_text.replace('\n', ' '),
                "options": {k: v.replace('\n', ' ') for k, v in options.items()},
                "correctAnswer": correct_answer,
                "solution": solution.replace('\n', ' ')
            })

    with open('questions.json', 'w', encoding='utf-8') as f:
        json.dump(questions, f, indent=4)
        
    print(f"Extracted {len(questions)} questions.")

if __name__ == '__main__':
    parse_questions()
