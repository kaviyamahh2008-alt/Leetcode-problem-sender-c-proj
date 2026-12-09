#include <stdio.h>
#include <string.h>

struct Problem {
    char title[40];
    char difficulty[15];
    char description[220];
};

int main(void) {
    struct Problem problems[] = {
        {"Two Sum", "Easy", "Return indices of two numbers whose sum equals the target."},
        {"Reverse String", "Easy", "Reverse the given sequence of characters."},
        {"Contains Duplicate", "Easy", "Check whether an integer array contains a repeated value."}
    };
    int choice;
    char name[60], email[100];
    int total = (int)(sizeof(problems) / sizeof(problems[0]));

    printf("=====================================\n");
    printf("     DAILY LEETCODE PROBLEM SENDER  \n");
    printf("=====================================\n");
    printf("Enter student name: ");
    if (scanf(" %59[^\n]", name) != 1) return 1;
    printf("Enter email address: ");
    if (scanf(" %99s", email) != 1) return 1;

    printf("\nChoose today's sample problem:\n");
    for (int i = 0; i < total; i++) {
        printf("%d. %s (%s)\n", i + 1, problems[i].title, problems[i].difficulty);
    }
    printf("Enter choice (1-%d): ", total);
    if (scanf("%d", &choice) != 1 || choice < 1 || choice > total) {
        printf("Invalid choice. Please run the program again.\n");
        return 1;
    }

    printf("\n--------- EMAIL PREVIEW ---------\n");
    printf("To: %s\n", email);
    printf("Hello %s!\n", name);
    printf("Today's coding problem: %s\n", problems[choice - 1].title);
    printf("Difficulty: %s\n", problems[choice - 1].difficulty);
    printf("Task: %s\n", problems[choice - 1].description);
    printf("---------------------------------\n");
    printf("Demo completed. This C program creates an email preview; it does not send a real email.\n");
    return 0;
}
