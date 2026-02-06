import math
import matplotlib.pyplot as plt
import numpy as np

def plot_function():
    expression = input("Enter a function to plot (e.g., y = x^2): ")

    if "x" not in expression:
        print("Invalid input. Please include 'x' in your expression.")
        return

    try:
        x = np.linspace(-10, 10, 400)
        y = eval(expression)
        plt.plot(x, y)
        plt.xlabel("x")
        plt.ylabel("y")
        plt.title("Graph of " + expression)
        plt.grid(True)
        plt.show()
    except Exception as e:
        print(f"An error occurred: {e}")

def scientific_calculator():
    print("Scientific Calculator")
    print("Available operations:")
    print("1. Basic Arithmetic (e.g., +, -, *, /)")
    print("2. Trigonometric Functions (e.g., sin, cos, tan)")
    print("3. Exponentiation (^)")
    print("4. Square Root (sqrt)")
    print("5. Logarithm (log)")
    print("6. Complex Numbers (e.g., 2+3)")
    print("7. Graphing (plot a function)")
    print("8. Quit (exit)")

    while True:
        operation = input("Select an operation: ")

        if operation == 'exit':
            break
        elif operation == 'plot':
            plot_function()
            continue

        if operation not in ['+', '-', '*', '/', 'sin', 'cos', 'tan', '^', 'sqrt', 'log', 'complex']:
            print("Invalid operation. Please try again.")
            continue

        # The rest of your calculator code for basic operations

if __name__ == "__main__":
    scientific_calculator()

def scientific_calculator():
    print("Scientific Calculator")
    print("Available operations:")
    print("1. Basic Arithmetic (e.g., +, -, *, /)")
    print("2. Trigonometric Functions (e.g., sin, cos, tan)")
    print("3. Exponentiation (^)")
    print("4. Square Root (sqrt)")
    print("5. Logarithm (log)")
    print("6. Complex Numbers (e.g., 2+3)")
    print("7. Quit (exit)")

    while True:
        operation = input("Select an operation: ")

        if operation == 'exit':
            break

        if operation not in ['+', '-', '*', '/', 'sin', 'cos', 'tan', '^', 'sqrt', 'log', 'complex']:
            print("Invalid operation. Please try again.")
            continue

        if operation in ['+', '-', '*', '/']:
            num1 = float(input("Enter the first number: "))
            num2 = float(input("Enter the second number: "))

            if operation == '+':
                result = num1 + num2
            elif operation == '-':
                result = num1 - num2
            elif operation == '*':
                result = num1 * num2
            elif operation == '/':
                if num2 != 0:
                    result = num1 / num2
                else:
                    result = "Division by zero error."

        elif operation in ['sin', 'cos', 'tan']:
            angle = float(input("Enter the angle (in degrees): "))

            if operation == 'sin':
                result = math.sin(math.radians(angle))
            elif operation == 'cos':
                result = math.cos(math.radians(angle))
            elif operation == 'tan':
                result = math.tan(math.radians(angle))

        elif operation == '^':
            base = float(input("Enter the base: "))
            exponent = float(input("Enter the exponent: "))
            result = base ** exponent

        elif operation == 'sqrt':
            num = float(input("Enter a number: "))
            if num >= 0:
                result = math.sqrt(num)
            else:
                result = "Invalid input (sqrt of negative number)."

        elif operation == 'log':
            num = float(input("Enter a positive number: "))
            if num > 0:
                result = math.log(num)
            else:
                result = "Invalid input (log of non-positive number)."

        elif operation == 'complex':
            real = float(input("Enter the real part: "))
            imag = float(input("Enter the imaginary part: "))
            if imag != 0:
                result = complex(real, imag)
            else:
                result = real

        print("Result:", result)

if __name__ == "__main__":
    scientific_calculator()


