import re
# Python Library - Regular Expressions 

def check_password_strength(password):
    if len(password) < 8:
        return "Weak: Password must be at least 8 characters"

    if not any(char.isdigit() for char in password):
        return "Weak: Password must contain a digit"

    if not any(char.isupper() for char in password):
        return "Weak: Password must contain an uppercase character"

    if not re.search(r"[!@#$%^&*()_+\-={}|\\:;\"'><,.]", password):
        return "Medium: Password must contain a special character"

    return "Strong: Your password is secured!"


def password_checker():
    print("Welcome to the password strength checker")

    while True:
        password = input("Enter your password or type 'exit' to quit: ")

        if password.lower() == 'exit':
            print("Thank you for using this tool")
            break

        result = check_password_strength(password)
        print(result)


if __name__ == "__main__":
    password_checker()