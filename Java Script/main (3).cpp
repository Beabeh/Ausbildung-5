#include <iostream>

void hello_world()
{
    std::cout << "Hello World" << std::endl;
}

void multiply(double num_one, double num_two)
{
    double result = num_one * num_two;
    std::cout << result << std::endl;
}

double multiply_without_print(double num_one, double num_two)
{
    double result = num_one * num_two;
    return result;
}

int main()
{
    hello_world();
    multiply(2.2, 2.4);

    double result = multiply_without_print(5.37, 7.91);
    std::cout << result << std::endl;
    return 0;
}