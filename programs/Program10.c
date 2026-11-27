#include <stdio.h>
#include <stdlib.h>
#include <conio.h>

void LinearSearch();
void BinarySearch();

int main()
{
    char c;

    system("cls");

    printf("================================\n");
    printf("       SEARCHING MODULE\n");
    printf("================================\n\n");

    printf("1. Linear Search\n");
    printf("2. Binary Search\n");
    printf("3. Exit\n");

    printf("\nEnter Your Choice: ");
    c = getch();

    printf("%c\n", c);

    if (c == '1')
    {
        LinearSearch();
    }
    else if (c == '2')
    {
        BinarySearch();
    }
    else if (c == '3')
    {
        exit(0);
    }
    else
    {
        printf("\nInvalid Choice!");
    }

    printf("\nDo you want to continue? Press 1 else any key: ");
    c = getch();

    if (c == '1')
    {
        main();
    }

    return 0;
}

// =================================
//          LINEAR SEARCH
// =================================

void LinearSearch()
{
    int arr[10];
    int i, c = 0, N = 10, data;

    system("cls");

    printf("LINEAR SEARCH MODULE\n\n");

    printf("Enter 10 Array Elements:\n\n");

    for (i = 0; i < N; i++)
    {
        printf("Enter Element %d: ", i + 1);
        scanf("%d", &arr[i]);
    }

    printf("\nArray Elements are:\n\n");

    for (i = 0; i < N; i++)
    {
        printf("%d  ", arr[i]);
    }

    printf("\n\nEnter Data to Find: ");
    scanf("%d", &data);

    for (i = 0; i < N; i++)
    {
        if (arr[i] == data)
        {
            printf("\nData Found: %d", data);
            printf("\nPosition: %d\n", i + 1);

            c = 1;
            break;
        }
    }

    if (c == 0)
    {
        printf("\nNo Data Found..\n");
    }
}

// =================================
//          BINARY SEARCH
// =================================

void BinarySearch()
{
    int arr[10];
    int i, j, temp, N = 10, data;
    int BEG, END, MID, c = 0;

    system("cls");

    printf("BINARY SEARCH MODULE\n\n");

    printf("Enter 10 Array Elements:\n\n");

    for (i = 0; i < N; i++)
    {
        printf("Enter Element %d: ", i + 1);
        scanf("%d", &arr[i]);
    }

    // Sorting the Array

    for (i = 0; i < N - 1; i++)
    {
        for (j = 0; j < N - i - 1; j++)
        {
            if (arr[j] > arr[j + 1])
            {
                temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }

    printf("\nSorted Array Elements are:\n\n");

    for (i = 0; i < N; i++)
    {
        printf("%d  ", arr[i]);
    }

    printf("\n\nEnter Data to Find: ");
    scanf("%d", &data);

    // Binary Search Algorithm

    BEG = 0;
    END = N - 1;

    while (BEG <= END)
    {
        MID = (BEG + END) / 2;

        if (arr[MID] == data)
        {
            printf("\nData Found: %d", data);
            printf("\nPosition: %d\n", MID + 1);

            c = 1;
            break;
        }
        else if (arr[MID] < data)
        {
            BEG = MID + 1;
        }
        else
        {
            END = MID - 1;
        }
    }

    if (c == 0)
    {
        printf("\nNo Data Found..\n");
    }
}
